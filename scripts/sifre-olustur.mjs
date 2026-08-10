// Panel şifresi için karşılık (hash) üretir.
// Kullanım: node scripts/sifre-olustur.mjs "secilen-sifre"
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error('Kullanım: node scripts/sifre-olustur.mjs "secilen-sifre"');
  process.exit(1);
}
if (password.length < 10) {
  console.error("Şifre en az 10 karakter olmalı.");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const digest = scryptSync(password, salt, 64).toString("hex");

console.log("\nPANEL_PASSWORD_HASH=" + salt + ":" + digest);
console.log("PANEL_SESSION_SECRET=" + randomBytes(32).toString("hex"));
console.log("\nBu iki satırı ortam değişkenlerine ekleyin. Şifrenin kendisi hiçbir yerde saklanmaz.\n");
