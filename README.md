# Murad Tiryakioğlu — Akademik Portfolyo Plan 2

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, `next/font` ve Lucide ile hazırlanmış iki dilli akademik portfolyo önizlemesi.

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

Ardından:

- Türkçe site: `http://localhost:3001/tr`
- English site: `http://localhost:3001/en`
- Hakkında: `http://localhost:3001/tr/hakkinda`
- Araştırmalar: `http://localhost:3001/tr/arastirmalar-yayinlar`
- Türkçe kitaplar: `http://localhost:3001/tr/kitaplar`
- English books: `http://localhost:3001/en/books`
- Akademik girişimler: `http://localhost:3001/tr/akademik-girisimler`
- Dersler: `http://localhost:3001/tr/dersler`
- İletişim: `http://localhost:3001/tr/iletisim`
- Demo panel: `http://localhost:3001/panel-preview`

## Doğrulama

```bash
npm run lint
npm run typecheck
npm run build
```

Panel gerçek backend veya authentication içermez. Kitap ve yayın değişiklikleri yalnızca aynı tarayıcının `localStorage` alanında saklanır. “Demo verilerini sıfırla” seçeneği başlangıç içeriğini geri yükler.

Bu klasör çok sayfalı Plan 2 varyantıdır. Plan 1 ile kaynak veya LocalStorage
anahtarı paylaşmaz; iki demo birbirinden bağımsız çalışır.

Profil; Afyon Kocatepe Üniversitesi, İletişim Yayınları, DergiPark, TR Dizin ve kullanıcı tarafından sağlanan akademik profil bağlantıları esas alınarak hazırlanmıştır. Kitap bibliyografisi bir defalık kaynak kontrolüyle yerel veri dosyasına işlenmiş, kullanıcı tarafından sağlanan gerçek kapak görselleri yerel `public` klasörüne alınmıştır. İngilizce metinler doğrulanmış Türkçe bilgilerin editoryal çevirisidir.

Her başlangıç verisinin dayandığı kaynak ve desteklediği alanlar `data/sources.ts` dosyasında belgelenmiştir. Bu bağlantılar yalnızca editoryal kayıt içindir; uygulama çalışma anında veri çekmez.
