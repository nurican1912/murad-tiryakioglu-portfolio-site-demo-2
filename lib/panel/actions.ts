"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isSignedIn, signIn, signOut } from "@/lib/auth/session";
import { getContent } from "@/lib/content";
import { getMediaStore } from "@/lib/storage";
import { getStore } from "@/lib/store";
import { createSeedContent } from "@/lib/store/seed";
import type { SiteContent } from "@/lib/store/types";

/** Her yazma işleminden önce oturum kontrolü. */
async function requireSession() {
  if (!(await isSignedIn())) {
    throw new Error("Bu işlem için giriş yapmanız gerekiyor.");
  }
}

/**
 * İçerik değişince ilgili sayfalara "yeniden üretil" sinyali gider.
 * Önceden üretilmiş sayfalar bu sayede saniyeler içinde güncellenir.
 */
function refreshSite() {
  revalidatePath("/", "layout");
}

export async function saveContent(next: SiteContent) {
  await requireSession();
  await getStore().write(next);
  refreshSite();
}

/** Tek bir alanı güncelleyen yardımcı — panel formları bunu kullanır. */
export async function updateContent(
  patch: (current: SiteContent) => SiteContent,
): Promise<void> {
  await requireSession();
  const current = await getContent();
  await getStore().write(patch(structuredClone(current)));
  refreshSite();
}

export async function resetToSeed() {
  await requireSession();
  await getStore().write(createSeedContent());
  refreshSite();
}

export async function uploadMedia(formData: FormData) {
  await requireSession();
  const file = formData.get("file");
  const folder = formData.get("folder");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Dosya seçilmedi.");
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("Yalnızca görsel dosyaları yüklenebilir.");
  }
  const target = folder === "portraits" ? "portraits" : "covers";
  const item = await getMediaStore().upload(file, target);
  refreshSite();
  return item;
}

export async function removeMedia(key: string) {
  await requireSession();
  await getMediaStore().remove(key);
  refreshSite();
}

export async function signInAction(_prev: string | null, formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const ok = await signIn(email, password);
  if (!ok) return "E-posta veya şifre hatalı.";
  redirect("/panel");
}

export async function signOutAction() {
  await signOut();
  redirect("/panel/giris");
}
