// Aşama doğrulaması: iki anlık görüntüyü anlamlı içerik düzeyinde karşılaştırır.
// Derleme hash'leri, script gövdeleri ve Next.js iç verisi gürültü sayılır ve ayıklanır.
// Kullanım: node .baseline/karsilastir.mjs oncesi sonrasi
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const [, , aDir, bDir] = process.argv;
if (!aDir || !bDir) {
  console.error("Kullanım: node .baseline/karsilastir.mjs <oncesi> <sonrasi>");
  process.exit(1);
}

const base = ".baseline";

/** Sadece görünür yapıyı bırakır: script/style gövdeleri ve hash'li adlar atılır. */
function normalize(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<link[^>]*>/g, "")
    .replace(/\/_next\/static\/[^"' ]+/g, "[chunk]")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Sınıf adlarını sırayla çıkarır — görsel değişimin en hassas göstergesi. */
function classes(html) {
  return [...html.matchAll(/class="([^"]*)"/g)].map((m) => m[1]);
}

/** Etiketler arasındaki görünür metin. */
function text(html) {
  return normalize(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const dirA = join(base, aDir);
const dirB = join(base, bDir);
if (!existsSync(dirA) || !existsSync(dirB)) {
  console.error(`Klasör bulunamadı: ${existsSync(dirA) ? dirB : dirA}`);
  process.exit(1);
}

const files = readdirSync(dirA).filter((f) => f.endsWith(".html"));
let farkli = 0;

for (const file of files) {
  const pathB = join(dirB, file);
  if (!existsSync(pathB)) {
    console.log(`EKSİK    ${file.padEnd(22)} sonraki anlık görüntüde yok`);
    farkli++;
    continue;
  }
  const a = readFileSync(join(dirA, file), "utf8");
  const b = readFileSync(pathB, "utf8");

  const ca = classes(a).join("\n");
  const cb = classes(b).join("\n");
  const ta = text(a);
  const tb = text(b);

  const sinifFark = ca !== cb;
  const metinFark = ta !== tb;

  if (!sinifFark && !metinFark) {
    console.log(`AYNI     ${file.padEnd(22)}`);
    continue;
  }

  farkli++;
  const detay = [];
  if (sinifFark) {
    const la = classes(a);
    const lb = classes(b);
    detay.push(`stil: ${la.length} → ${lb.length} sınıf bloğu`);
    const ilk = la.findIndex((v, i) => v !== lb[i]);
    if (ilk !== -1) {
      detay.push(`ilk fark #${ilk}:\n      önce: ${la[ilk]}\n      sonra: ${lb[ilk] ?? "(yok)"}`);
    }
  }
  if (metinFark) {
    detay.push(`metin: ${ta.length} → ${tb.length} karakter`);
  }
  console.log(`FARKLI   ${file.padEnd(22)} ${detay.join(" | ")}`);
}

console.log(
  farkli === 0
    ? `\n✓ ${files.length} sayfanın tamamı birebir aynı.`
    : `\n✗ ${farkli}/${files.length} sayfada fark var.`,
);
process.exit(farkli === 0 ? 0 : 1);
