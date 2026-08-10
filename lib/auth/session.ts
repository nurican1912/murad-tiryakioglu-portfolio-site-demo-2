import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Tek kullanıcılı basit oturum.
 *
 * Şifre düz metin olarak hiçbir yerde tutulmaz; ortam değişkeninde yalnızca
 * "tuz:özet" biçiminde karşılığı durur. Oturum çerezi imzalıdır, içeriği
 * değiştirilirse doğrulama başarısız olur.
 */
const COOKIE = "mt_panel_session";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function secret() {
  const value = process.env.PANEL_SESSION_SECRET;
  if (!value || value.length < 16) {
    throw new Error(
      "PANEL_SESSION_SECRET tanımlı değil veya çok kısa (en az 16 karakter).",
    );
  }
  return value;
}

/** Şifre karşılığı üretir — kurulum sırasında bir kez çalıştırılır. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const digest = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${digest}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, digest] = stored.split(":");
  if (!salt || !digest) return false;
  const expected = Buffer.from(digest, "hex");
  const actual = scryptSync(password, salt, expected.length);
  // Sabit süreli karşılaştırma — zamanlama üzerinden şifre tahmini engellenir.
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

/** Kimlik bilgilerini doğrular. Doğruysa oturum çerezini yazar. */
export async function signIn(email: string, password: string): Promise<boolean> {
  const expectedEmail = process.env.PANEL_EMAIL;
  const storedPassword = process.env.PANEL_PASSWORD_HASH;
  if (!expectedEmail || !storedPassword) return false;
  if (email.trim().toLowerCase() !== expectedEmail.trim().toLowerCase()) return false;
  if (!verifyPassword(password, storedPassword)) return false;

  const expires = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = `${expectedEmail}.${expires}`;
  const store = await cookies();
  store.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
  return true;
}

export async function signOut() {
  const store = await cookies();
  store.delete(COOKIE);
}

/** Geçerli bir oturum var mı? */
export async function isSignedIn(): Promise<boolean> {
  if (!process.env.PANEL_EMAIL || !process.env.PANEL_PASSWORD_HASH) return false;
  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  if (!raw) return false;

  const lastDot = raw.lastIndexOf(".");
  if (lastDot === -1) return false;
  const payload = raw.slice(0, lastDot);
  const signature = raw.slice(lastDot + 1);

  const expected = Buffer.from(sign(payload), "hex");
  const actual = Buffer.from(signature, "hex");
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return false;
  }

  const expires = Number(payload.split(".").pop());
  return Number.isFinite(expires) && expires > Date.now();
}

/** Panel kurulmuş mu? (Ortam değişkenleri tanımlı mı?) */
export function isPanelConfigured(): boolean {
  return Boolean(
    process.env.PANEL_EMAIL &&
      process.env.PANEL_PASSWORD_HASH &&
      process.env.PANEL_SESSION_SECRET,
  );
}
