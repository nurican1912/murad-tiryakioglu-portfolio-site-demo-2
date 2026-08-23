# Murad Tiryakioğlu — Akademik Portfolyo

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, `next/font` ve Lucide ile
hazırlanmış iki dilli (Türkçe / İngilizce) akademik portfolyo sitesi.

## Çalıştırma

```bash
npm install
npm run dev
```

Windows PowerShell `npm` komutunu tanımıyorsa proje klasöründeki `baslat.ps1`
dosyası çalıştırılabilir:

```powershell
powershell -ExecutionPolicy Bypass -File .\baslat.ps1
```

Hem `npm` hem de `powershell` komutu PATH içinde bulunamıyorsa:

```powershell
.\baslat.cmd
```

## Sayfalar

| Sayfa | Türkçe | English |
| --- | --- | --- |
| Ana sayfa | `/tr` | `/en` |
| Hakkında | `/tr/hakkinda` | `/en/about` |
| Araştırmalar | `/tr/arastirmalar-yayinlar` | `/en/research-publications` |
| Kitaplar | `/tr/kitaplar` | `/en/books` |
| Akademik girişimler | `/tr/akademik-girisimler` | `/en/academic-initiatives` |
| Dersler | `/tr/dersler` | `/en/teaching` |
| İletişim | `/tr/iletisim` | `/en/contact` |

`/` adresi `/tr` sayfasına yönlendirir.

## Yapı

- `app/` — App Router sayfaları, kök `layout.tsx` ve `globals.css`.
- `components/public-site-v2.tsx` — ziyaretçiye açık tüm sayfaların bileşenleri.
- `data/` — profil, kitap, yayın ve yönlendirme verilerinin tip güvenli tanımları.
- `public/` — portre ve kitap kapağı görselleri.

İçerik derleme anında `data/` klasöründeki dosyalardan okunur; uygulama çalışma
anında herhangi bir dış kaynağa istek atmaz ve yönetim paneli içermez.

## Doğrulama

```bash
npm run lint
npm run typecheck
npm run build
```

## İçerik kaynakları

Profil bilgileri Afyon Kocatepe Üniversitesi İktisat Bölümü sayfası, İletişim
Yayınları yazar biyografisi, DergiPark yazar profili ve kullanıcı tarafından
sağlanan akademik profil bağlantıları esas alınarak hazırlanmıştır. Kitap
bibliyografisi bir defalık kaynak kontrolüyle yerel veri dosyasına işlenmiş,
kullanıcı tarafından sağlanan kapak görselleri yerel `public` klasörüne
alınmıştır. İngilizce metinler doğrulanmış Türkçe bilgilerin editoryal
çevirisidir.
