# Kurulum

Siteyi yayına almak ve paneli çalışır hâle getirmek için gereken adımlar.
Kod tarafı hazır — burada yapılacaklar yalnızca hesap açma ve ayar girme.

---

## 1. Panel girişi (zorunlu)

Panel, ortam değişkenleri tanımlanmadan giriş kabul etmez.

Şifre karşılığını üretin:

```bash
node scripts/sifre-olustur.mjs "buraya-secilen-sifre"
```

Çıktıdaki iki satırı ve e-posta adresini ortam değişkeni olarak ekleyin:

```
PANEL_EMAIL=hocanin@adresi.com
PANEL_PASSWORD_HASH=<üretilen değer>
PANEL_SESSION_SECRET=<üretilen değer>
```

Şifrenin kendisi hiçbir yerde saklanmaz; yalnızca geri döndürülemez karşılığı tutulur.

**Yerel geliştirme için:** proje kökünde `.env.local` dosyası oluşturup bu satırları yazın.
**Vercel için:** Project Settings → Environment Variables.

Panel adresi: `/panel`

---

## 2. Veritabanı (üretim için zorunlu)

Tanımlanmazsa site çalışır ama panelden yapılan değişiklikler kalıcı olmaz.

1. Vercel panelinde **Storage → Create Database → Neon Postgres**
2. Bölge olarak **Frankfurt (eu-central-1)** seçin — Türkiye'ye en yakın nokta
3. Vercel bağlantı bilgisini otomatik ekler; değişken adının `DATABASE_URL` olduğundan emin olun

Tablo ilk çağrıda kendini oluşturur, başlangıç içeriği otomatik yazılır.
Elle SQL çalıştırmanız gerekmez.

---

## 3. Görsel yükleme (üretim için zorunlu)

Tanımlanmazsa panelden görsel yüklenemez (mevcut görseller çalışmaya devam eder).

1. Vercel panelinde **Storage → Create → Blob**
2. Oluşan `BLOB_READ_WRITE_TOKEN` değişkeninin projeye bağlı olduğunu doğrulayın

---

## 4. Sunucu bölgesi

Vercel Project Settings → Functions → Region: **Frankfurt (fra1)**

Varsayılan Washington'dır; Türkiye'den gelen ziyaretçiler için belirgin fark yaratır.

---

## Ortam değişkenleri özeti

| Değişken | Zorunlu mu | Ne işe yarar |
|---|---|---|
| `PANEL_EMAIL` | Evet | Panel giriş adresi |
| `PANEL_PASSWORD_HASH` | Evet | Şifre karşılığı |
| `PANEL_SESSION_SECRET` | Evet | Oturum çerezi imzası |
| `DATABASE_URL` | Üretimde evet | İçerik deposu (Neon Postgres) |
| `BLOB_READ_WRITE_TOKEN` | Üretimde evet | Görsel deposu (Vercel Blob) |

Hiçbiri tanımlı değilken site yine çalışır: içerik başlangıç verisinden okunur,
panel "kurulmadı" uyarısı gösterir. Geliştirme sırasında içerik
`content/site-content.json` dosyasına, görseller `public/uploads/` klasörüne yazılır.

---

## Doğrulama

```bash
npm run lint
npm run typecheck
npm run build
```

Aşama doğrulaması (sitenin görünümünün değişmediğini kontrol eder):

```bash
node .baseline/karsilastir.mjs oncesi sonrasi
```
