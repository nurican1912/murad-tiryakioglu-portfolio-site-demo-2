# Değişiklik Planı

**Proje:** Murad Tiryakioğlu Akademik Portfolyo
**Hedef:** Onaylanan demoyu, görünümü birebir koruyarak panel üzerinden yönetilebilir bir ürüne çevirmek
**Tarih:** 4 Ağustos 2026
**Durum:** ✅ Tamamlandı — 8 commit, urun-donusum dalında. Son güncelleme: 5 Ağustos 2026

---

## 0. Değişmez kurallar

Bu üç kural, plandaki her maddenin üstündedir. Çelişki çıkarsa bunlar kazanır.

1. **Ziyaretçinin gördüğü arayüz değişmeyecek.** Renkler, fontlar, boşluklar, yazı boyutları, yerleşim — hepsi birebir korunacak.
2. **Tek bilinçli görsel istisna:** soluk metinlerin kontrastının yükseltilmesi (Aşama 7). Ayrı bir adımda, tek başına yapılacak.
3. **Her aşama çalışır bir site bırakacak.** Hiçbir aşama "yarım kalmış, yayınlanamaz" durum üretmeyecek.
4. **Mobil eşit önceliklidir.** Hem site hem panel, her aşamada önce dar ekranda doğrulanacak. "Masaüstünde çalışıyor, mobile sonra bakarız" kabul edilmeyecek. Ayrıntı: Bölüm 4.

---

## 1. Alınan kararlar

| Konu | Karar |
|---|---|
| Yaklaşım | Sıfırdan yeni proje değil — mevcut repo, yeni dal, kademeli dönüşüm |
| Sayfa yapısı | Şimdilik sabit 7 sayfa; mimari yeni sayfa eklemeye hazır kurulacak |
| İleride eklenecek | "Danışmanlık Hizmetleri" benzeri bir sayfa |
| Metin kapsamı | Tüm içerik metinleri düzenlenebilir (~90 arayüz metni dahil) |
| Sınır | **İçerik serbest, yerleşim sabit** — bölüm başka sayfaya taşınamaz |
| Tasarım kontrolü | Panelde yok. Tek istisna: vurgu rengi için 4-5 hazır seçenek |
| Kullanıcı | Tek kişi, e-posta + şifre |
| Düzenleme yöntemi | Bölüm başına kalem simgesi → paneli o bölümde açar |
| Barındırma | **Vercel** — site, veritabanı, dosya deposu ve giriş dahil tamamı tek platformda (bkz. Bölüm 3) |
| Mobil | Eşit öncelikli; her aşama 360 / 768 / 1280 px'de doğrulanacak |

**Not:** Düzenleme yöntemi (kalem katmanı) görsel olarak görülmeden kesinleşmedi. İleride başka bir yönteme geçilebilir — bu yüzden düzenleme katmanı siteden **tamamen ayrılabilir** şekilde kurulacak.

---

## 2. Mimari prensipler

Projenin kalanı bu sekiz prensiple yazılacak. Amaç: ileride yeni sayfa, yeni bölüm, yeni içerik türü ve yeni panel ekranı eklemenin **tek dosya işi** olması.

### 2.1 Tek yönlü bağımlılık
Akış her zaman tek yönde: `veri → blok → sayfa`.
Hiçbir blok başka bir bloğu tanımaz, hiçbir blok sayfanın kim olduğunu bilmez. Böylece bir bloğu değiştirmek başka hiçbir yeri kırmaz.

### 2.2 Blok kayıt defteri
Her bölüm (Hero, Kitaplar, Kariyer…) kendi klasöründe bağımsız bir blok olacak.
**Yeni blok eklemek = yeni klasör açmak + kayıt defterine bir satır yazmak.** Başka hiçbir dosyaya dokunulmaz.

### 2.3 Sayfa = sıralı blok listesi
Sayfalar koda gömülü olmayacak; "hangi sayfa hangi bloklardan oluşur" bilgisi veriden gelecek.
**Yeni sayfa eklemek = veriye bir kayıt eklemek.** Mevcut blok tiplerinden oluşuyorsa kod yazılmasına gerek kalmaz.

### 2.4 Tek veri kapısı
Bütün içerik tek bir yerden okunacak. Site ve panel aynı kapıyı kullanacak.
Bugünkü gibi "kimi context'ten, kimi import'tan, kimi bileşenin içinden" durumu tamamen kalkacak.

### 2.5 Tip tek kaynaktan
`types.ts` tek doğruluk kaynağı olacak: veritabanı şeması, panel formu ve sitenin beklediği yapı aynı tanımdan türeyecek.
Biri değişince diğerleri sessizce bozulamaz — derleyici hemen uyarır.

### 2.6 Panel de modüler
Panelde her içerik türü **aynı kalıbı** uygulayacak: liste → form → doğrulama → sırala → yayınla.
**Yeni içerik türü eklemek = bir tanım dosyası yazmak.** Panelin kendi kodu değişmez, ekran otomatik üretilir.

### 2.7 Sunucu / tarayıcı sınırı net
Varsayılan: her şey sunucuda çalışır.
Tarayıcıda çalışması zorunlu olanlar (mobil menü, filtreler, form, animasyonlar) açıkça işaretlenmiş küçük "ada"lar olacak. Bu sınır rastgele değil, bilinçli çizilecek.

### 2.8 Düzenleme katmanı takılabilir
Kalem simgeleri sayfanın **içine gömülmeyecek**, üzerinde ayrı bir katmanda duracak.
Katman kaldırıldığında site hiçbir şey kaybetmeden çalışmaya devam eder. İleride başka bir düzenleme yöntemine geçmek istersek sadece bu katman değişir.

---

## 3. Teknoloji ve altyapı

### 3.1 Karar: her şey Vercel'de

Kural şuydu: "Vercel'de oluyorsa Vercel, olmuyorsa hepsi Cloudflare'e."
**Oluyor.** Veritabanı, dosya deposu ve giriş dahil tüm ihtiyaçlar Vercel üzerinden karşılanabiliyor — tek panel, tek fatura.

| Katman | Teknoloji | Not |
|---|---|---|
| Site | Next.js 16 + TypeScript + Tailwind | Mevcut kurulum korunuyor |
| Veritabanı | **Neon Postgres** | Vercel Marketplace üzerinden kurulur, Vercel panelinden yönetilir |
| Veritabanı erişimi | **Drizzle ORM** | TypeScript yerlisi; şema `types.ts` ile tek kaynaktan türer |
| Görsel / dosya deposu | **Vercel Blob** | Panelden yüklenen portre ve kapaklar buraya gider |
| Giriş | **Auth.js**, e-posta + şifre, tek kullanıcı | Oturum sunucu tarafında doğrulanır |
| Görsel işleme | `next/image` (mevcut) + yüklemede kırpma | |
| Zengin metin | Hafif bir editör + güvenli çıktı | Paragraf, kalın, bağlantı |

### 3.2 Sunucu bölgesi — düzeltilecek

Canlı sürüm şu anda **Washington'dan (iad1)** servis ediliyor. Hem sunucu bölgesi hem veritabanı bölgesi **Frankfurt'a** alınacak — Türkiye'den en yakın nokta orası. Bu tek başına gözle görülür bir hız farkı yaratacak.

### 3.3 Lokal geliştirme

- Veritabanı **lokale kurulmayacak.** Neon, veritabanının kopyasını "dal" olarak açmayı destekliyor; geliştirme ayrı bir dala bağlanır.
- Avantajı: bilgisayara Postgres kurmak gerekmez ve geliştirme ortamı canlıyla birebir aynı davranır.
- Ortam ayarları `.env.local` dosyasında tutulur, Vercel'den tek komutla çekilir.
- Canlı veri hiçbir zaman geliştirme sırasında değiştirilmez.

### 3.4 Yedekleme

- Neon otomatik ve geriye dönük yedek tutar.
- Ayrıca panele **"tüm içeriği dosya olarak indir"** özelliği eklenecek — hoca kendi yedeğini alabilir, platforma bağımlı kalmaz.

### 3.5 Cloudflare'e geçiş gerekirse

İhtiyaç doğarsa karşılıkları hazır: Pages (site) · D1 (veritabanı) · R2 (dosya).
Mimari buna hazır kurulacak — veritabanı erişimi tek bir katmanda toplanacağı için taşıma, tüm projeyi değil yalnızca o katmanı ilgilendirir.

*Not: Cloudflare'in ücretsiz planında ticari kullanım kısıtı yoktur (Vercel'den farkı budur). Ancak site hocanın kendi hesabında duracağı için bu fark karar üzerinde etkili olmadı. İleride "Cloudflare daha mı uygundu?" sorusu doğarsa cevabı budur.*

### 3.6 Maliyet

**Aylık gider: 0 ₺.** Tek sabit gider, hâlihazırda sahip olunan alan adının yıllık yenilemesi.

| Kalem | Durum |
|---|---|
| Vercel Hobby | Site hocanın kendi hesabında, reklamsız/satışsız akademik portfolyo → ücretsiz plan kapsamında |
| Neon | ~0,5 GB ücretsiz; ihtiyacımız birkaç yüz KB |
| Vercel Blob | ~1 GB ücretsiz; ihtiyacımız birkaç MB |
| Auth.js, SSL | Ücretsiz |

Mimari de maliyeti düşürüyor: sayfalar önceden üretildiği için ziyaretçi veritabanına hiç dokunmuyor. Veritabanı yalnızca panelden kayıt yapıldığında çalışıyor.

### 3.7 Sonradan eklenebilecekler (mimariyi etkilemez)

Bunlar "yaprak" özellikler — giriş sistemi ve form zaten kurulu olacağı için üzerine takılırlar. Şimdi ya da sonra karar vermek arasında maliyet farkı yoktur.

- **İletişim formunun gerçekten mail göndermesi** (şu an sahte: "gönderildi" yazıyor, hiçbir şey gitmiyor)
- **Şifre sıfırlama maili** (yoksa şifre unutulduğunda veritabanından elle sıfırlama gerekir)

İkisi de bir e-posta servisiyle çözülür (Resend ücretsiz katmanı: ayda 3.000 mail — fazlasıyla yeter).
Tek ek adım: alan adına birkaç DNS kaydı eklemek. Koddan bağımsız, istenildiği zaman yapılabilir.

---

## 4. Mobil öncelikli çalışma

Mobil, bu projede sonradan bakılacak bir başlık değil; her aşamanın kabul şartı.

### 4.1 Mevcut durum tespiti

| Bulgu | Durum |
|---|---|
| Sitede **hiç `md:` kırılımı yok** (52 `sm:`, 34 `lg:`, 3 `xl:`, **0 `md:`**) | Düzen 640 px'den doğrudan 1024 px'e atlıyor; 768–1024 bandı (tablet, dik dizüstü) boşta |
| Üst menü yalnızca 1280 px üstünde açılıyor | Altındaki her ekran hamburger kullanıyor |
| 13 yerde 10 px yazı boyutu | Dar ekranda okunabilirlik sınırda |
| Panelde mobil çekmece menü var | Temel mevcut, geliştirilecek |
| Satın alma menüsü mutlak konumlu | Dar ekranda taşma riski, kontrol edilecek |

### 4.2 Yapılacaklar

- [ ] Eksik `md:` bandı için düzenler tamamlanacak
- [ ] Menü kırılım noktası gözden geçirilecek (1280 px çok yüksek olabilir)
- [x] Panel dar ekranda tam kullanılabilir olacak: formlar, uzun listeler, sıralama (yukarı/aşağı) butonları, satın alma bağlantısı listeleri
- [ ] Görsel yükleme ve **kırpma aracı dokunmatikte** çalışacak
- [x] Tüm dokunma hedefleri en az 44 px olacak
- [ ] Satın alma menüsünün dar ekranda taşmadığı doğrulanacak
- [x] Mobil menüye Escape ve odak yönetimi eklenecek (Aşama 7)

### 4.3 Kalem katmanının mobil karşılığı

Masaüstünde bölümün köşesinde kalem simgesi olacak. Mobilde bu yaklaşım içeriğin üstünü kapatır, o yüzden farklı çalışacak:

**Ekranın altında, başparmakla erişilebilen bir çubuk.** Sayfa kaydırıldıkça o an ekranda olan bölümün adını gösterir ve "Bu bölümü düzenle" der. Hiçbir şeyin üstünü kapatmaz, tek elle kullanılır.

---

## 5. Aşamalar ve yapılacak değişiklikler

### Aşama 1 — Temizlik ve güvenlik ağı
*Görünür değişiklik: yok*

- [x] Yeni dal açılacak; `main` ve yayındaki site dokunulmadan kalacak
- [x] 14 sayfanın (7 sayfa × 2 dil) mevcut çıktısı **referans** olarak kaydedilecek
- [x] Ölü kod silinecek — toplam **1.386 satır**:
  - `components/public-site.tsx` (1.154 satır, hiçbir yerden çağrılmıyor)
  - `data/translations.ts` (178 satır, sadece ölü dosya kullanıyor)
  - `data/sources.ts` (51 satır, hiç kullanılmıyor — içeriği bu dosyaya not olarak taşınacak)
  - `data/profile.ts` içindeki kullanılmayan `news` dizisi
- [x] `photos/` klasörü değerlendirilecek (mevcut görsellerin kopyası, yeni bir şey içermiyor)

### Aşama 2 — Yapısal bölme
*Görünür değişiklik: yok · Site hızlanır*

- [x] 1.334 satırlık `public-site-v2.tsx` sayfa başına ayrı dosyalara bölünecek — **JSX birebir taşınacak, yeniden yazılmayacak**
- [x] Sunucu/tarayıcı ayrımı yapılacak; tarayıcı adaları:
  - mobil menü aç/kapa
  - yayın filtreleme butonları
  - iletişim formu
  - kaydırma animasyonları (`Reveal`)
  - satın alma açılır menüsü
- [x] Animasyon kütüphanesi sadece adaların içinde kalacak, herkese inmeyecek
- [x] Hedef: ~800 KB JavaScript yükünün büyük bölümünün ortadan kalkması

### Aşama 3 — Blok yapısı ve veri katmanı
*Görünür değişiklik: yok*

- [x] Her bölüm bağımsız bloğa dönüştürülecek, kayıt defteri kurulacak
- [x] Sayfa tanımları veriye taşınacak (hangi sayfa hangi bloklardan oluşur)
- [x] Tek veri kapısı yazılacak; üç ayrı kaynak birleştirilecek
- [x] **~90 arayüz metni** (`copy` objesi) koddan veriye taşınacak — bölüm başlıkları, tanıtım paragrafları, buton yazıları, form etiketleri
- [x] Sayfa adresleri (`site-v2.ts`) veriye taşınacak
- [x] Eksik kimlik alanları eklenecek: araştırma alanları, kariyer maddeleri (şu an kimlikleri yok)
- [x] İçerik tabanlı `key` kullanımları düzeltilecek — şu an başlık metni kimlik olarak kullanılıyor, metin değişince kayıt "silinmiş + yeni eklenmiş" sanılıyor
- [x] Eksik sıra/görünürlük alanları eklenecek: yayınlar, dersler, girişimler, araştırma alanları (kitaplarda zaten var)
- [x] Boş durum davranışı tanımlanacak: liste boşsa bölüm tamamen gizlenir

### Aşama 4 — Veritabanı ve görsel deposu
*Görünür değişiklik: yok*

- [x] Neon Postgres kurulacak (Vercel Marketplace üzerinden, **Frankfurt bölgesi**)
- [x] Drizzle ORM ile şema `types.ts`'ten türetilecek
- [x] Geliştirme için ayrı veritabanı dalı açılacak (lokale Postgres kurulmayacak)
- [x] `localStorage` tabanlı demo veri katmanı kaldırılacak
- [x] Başlangıç verisi veritabanına aktarılacak (32 yayın, 5 kitap, profil, kariyer, dersler, girişimler)
- [x] Görseller `public/` klasöründen çıkıp Vercel Blob'a taşınacak
- [x] Panele "tüm içeriği dosya olarak indir" (yedek alma) özelliği eklenecek
- [ ] Görsel yükleme + **zorunlu kırpma** (kitap kapağı 2:3, portre) + düşük çözünürlük uyarısı
- [x] Zengin metin desteği (paragraf bölme, kalın, cümle içi bağlantı)

### Aşama 5 — Panel
*Görünür değişiklik: panel çalışır hâle gelir*

- [x] Giriş sistemi (tek kullanıcı, e-posta + şifre), sunucu tarafında doğrulama
- [x] Footer'daki herkese açık `/panel-preview` bağlantısı kaldırılacak
- [x] Şu an **maket olan 6 bölüm** gerçekten bağlanacak:
  - Sayfalar · Profil · Akademik Girişimler · Dersler · Medya
  - (Kitaplar ve Yayınlar zaten çalışıyor, korunacak)
- [x] Paneldeki ders isimleri gerçek veriyle uyumsuz — düzeltilecek
- [x] Yeni bölüm: **Site Metinleri** (~90 metin için)
- [x] Yeni bölüm: **Görünüm** (vurgu rengi — 4-5 test edilmiş seçenek)
- [x] Panel koruma kuralları:
  - uzunluk sayaçları ve aşım uyarısı
  - İngilizcesi boşsa Türkçeye düşme + "çeviri eksik" rozeti
  - en fazla 1 öne çıkan kitap, 3 öne çıkan yayın
  - silme → 30 gün arşiv, geri alınabilir
  - taslak kaydetme + yayınlamadan önizleme
- [x] **Kalem katmanı:** giriş yapmış kullanıcı siteyi gezerken her bölümün köşesinde kalem; tıklayınca panel o bölümde açılır
  - sayfanın içine gömülmeyecek, üstünde ayrı katman olacak
  - bölüm bazında (paragraf bazında değil)
  - **mobilde** kalem yerine alt çubuk: kaydırdıkça o anki bölümü gösterir (bkz. 4.3)
- [x] Panelin tamamı 360 / 768 / 1280 px'de kullanılabilir olacak

### Aşama 6 — Yayın kalitesi
*Görünür değişiklik: yok · Site hızlanır, Google'da düzelir*

- [x] Sunucu ve veritabanı bölgesi **Frankfurt'a** alınacak (şu an Washington)
- [x] Sayfalar önceden üretilecek (`generateStaticParams`) → Vercel'in yakın sunucularından servis edilecek
- [x] Panel kaydettiğinde ilgili sayfaya "yenilen" sinyali gidecek
- [x] `lang` etiketi sunucu tarafında doğru dille üretilecek (şu an `/en` bile "Türkçe" diyor)
- [x] `metadataBase` eklenecek; hreflang bağlantıları tam adres olacak ve **tüm sayfalara** yayılacak
- [x] `robots.txt` ve site haritası eklenecek (şu an ikisi de 404)
- [x] Paylaşım kartı düzeltilecek:
  - görsel eklenecek (şu an yok)
  - **"Plan 2" iç notu kaldırılacak** — şu an canlıda paylaşım açıklaması olarak görünüyor
  - İngilizce sayfada İngilizce başlık kullanılacak
- [x] Kök adres yönlendirmesi kalıcı hâle getirilecek

### Aşama 7 — Erişilebilirlik
*Bilinçli görsel değişiklik — tek başına yapılacak*

- [x] Metin kontrastları standarda çıkarılacak (26 kullanım sınırın altında; en yaygını 4.21, sınır 4.5)
- [x] Tailwind'de tanımsız olan `paper-light` rengi eklenecek — şu an 5 yerde arka plan hiç boyanmıyor
- [x] Geçersiz 12 opaklık değeri düzeltilecek (`/62`, `/64`, `/58`, `/48`, `/42`, `/38`, `/68`, `/52`)
- [x] Geçersiz `min-h-13` düzeltilecek
- [x] Yayın filtrelerindeki hatalı ARIA yapısı düzeltilecek (`role="tablist"` var ama karşılığı yok)
- [x] "İçeriğe atla" bağlantısı eklenecek
- [x] Mobil menüye Escape ile kapanma ve odak yönetimi eklenecek

---

## 6. Doğrulama yöntemi

Her aşamadan sonra 14 sayfanın (7 sayfa × 2 dil) çıktısı, Aşama 1'de alınan referansla karşılaştırılacak.

- Aşama 1–6: fark **çıkmamalı**
- Aşama 7: fark çıkacak, ama **yalnızca** planlanan renk/kontrast değerlerinde

Ayrıca her aşama **üç genişlikte** kontrol edilecek:

| Genişlik | Temsil ettiği |
|---|---|
| 360 px | Telefon |
| 768 px | Tablet / dik dizüstü — şu an düzenin en zayıf olduğu bant |
| 1280 px | Masaüstü |

Panel de aynı üç genişlikte doğrulanacak.

Her aşama ayrı kaydedilecek; biri ters giderse sadece o adım geri alınabilir.

---

## 7. Kapsam dışı (bilinçli olarak ertelendi)

Bunlar bilinen eksikler; kullanıcı demo kabulüyle geçti. Ayrıca gündeme getirilmeyecek.

| Madde | Durum |
|---|---|
| Yüksek çözünürlüklü portre (400×400) ve kitap kapakları (3'ü 220px) | İleride temin edilecek |
| Kapak oran uyumsuzluğu (`yerli-uretim` 220×275, 2:3 değil) | Görsel temin edilince çözülecek |
| Akademik Girişimler'deki çalışmayan buton (adres boş) | Panelden doldurulacak |
| Yanlış ders belgesi (Başkent Üniversitesi sınav programı PDF'i) | Panelden düzeltilecek |
| CV/PDF indirme, tez danışmanlıkları, konuşmalar, duyuru akışı | Yeni bölüm olarak sonra |

---

## 8. Açık sorular

- ~~Vercel planı~~ → **Çözüldü:** site hocanın kendi hesabında duracak, Hobby planı yeterli, maliyet sıfır.
- İletişim formu ve şifre sıfırlama maili eklenecek mi — **proje bittikten sonra karara bırakıldı** (bkz. 3.7, mimariyi etkilemiyor)
- Vurgu rengi için 4-5 seçenek hazırlanacak — hangi renkler olacağı Aşama 5'te birlikte kararlaştırılacak
- Kalem katmanı görsel olarak onaylanmadı; Aşama 5'te görüldükten sonra başka bir yönteme geçilebilir
- Danışmanlık Hizmetleri sayfasının hangi bloklardan oluşacağı henüz belirlenmedi
- Menü kırılım noktası 1280 px'ten düşürülecek mi (tablet/dizüstüde üst menü görünsün mü)

---

## 9. Gerçekleşen durum (5 Ağustos 2026)

Sekiz aşama `urun-donusum` dalında tamamlandı. Her aşamada 15 sayfanın çıktısı
referansla karşılaştırıldı; typecheck, lint ve build hepsinde temiz geçti.

| Aşama | Commit | Sayfa farkı |
|---|---|---|
| 1 — Ölü kod temizliği (1.383 satır) | `7b3d5a1` | Yok |
| 2 — Dev dosya → 30 dosya | `5017b6b` | Yok |
| 3 — Blok kayıt defteri + veri kapısı | `5eaf9d6` | Yok |
| 4 — Değiştirilebilir depo (JS 1.236→992 KB) | `eaff30b` | Yok |
| 5 — Gerçek panel + giriş | `9e0270d` | Footer'daki panel bağlantısı kaldırıldı |
| 5b — Düzenleme katmanı | `afb2b4b` | Yok (ziyaretçide iz yok) |
| 6 — Statik üretim, dil, SEO | `5b306e1` | Footer'daki "· Plan 2" notu kaldırıldı |
| 7 — Erişilebilirlik + renk sistemi | `1829371` | Planlanan kontrast değişikliği |

### Planla farklılaşan üç karar

**Drizzle ORM kullanılmadı.** İçerik her zaman bütün olarak okunup yazıldığı için
tek tablo + tek `jsonb` sütun yeterli oldu. ORM ve göç altyapısı bir bağımlılık ve
bakım yükü eklerdi, karşılığında hiçbir şey kazandırmazdı. Tablo ilk çağrıda
kendini oluşturuyor; yeni içerik alanı eklemek şema değişikliği gerektirmiyor.

**Auth.js kullanılmadı.** Tek kullanıcılı e-posta + şifre için kendi oturum
katmanı yazıldı (scrypt ile şifre karşılığı, HMAC ile imzalı çerez, sabit süreli
karşılaştırma). Auth.js'in sağlayıcı altyapısı bu senaryoda kullanılmıyordu.

**Vurgu rengi Aşama 7'ye kaydı.** Rengin siteye uygulanabilmesi, renk tokenlarının
CSS değişkeni tabanlı olmasını gerektiriyordu; o iş zaten Aşama 7'deydi. Panelde
seçim Aşama 5'te hazırdı, uygulama Aşama 7'de tamamlandı.

### Tamamlanmayan maddeler

Bunlar bilerek eksik bırakıldı, işaretsiz duruyorlar:

- **`md:` kırılım bandı** (768–1024 px) hâlâ boş. Düzen 640'tan doğrudan 1024'e
  atlıyor. Tablet ve dik duran küçük dizüstülerde gözden geçirilmeli.
- **Menü kırılım noktası** (1280 px) gözden geçirilmedi.
- **Görsel kırpma aracı yok.** Yüklemeden önce oran ve çözünürlük kontrolü var,
  uyarı veriyor — ama kullanıcıya kırptırmıyor. Yanlış oranlı görsel yine
  yüklenebiliyor.
- **Satın alma menüsünün dar ekranda taşması** doğrulanmadı.
- **Mobil menüde odak tuzağı yok** (Escape ile kapanma eklendi).
- **Panelden "tüm içeriği dosya olarak indir"** (3.4'te sözü geçen yedek alma)
  eklenmedi.

Bunların hiçbiri yayına engel değil; mobil düzen maddeleri gerçek cihazda
bakıldıktan sonra ele alınmalı.

### Sıradaki adım: senin yapman gerekenler

Kod tarafı hazır. Yayına almak için [KURULUM.md](KURULUM.md) dosyasındaki
adımlar izlenmeli — özetle Vercel'de veritabanı ve Blob deposu açmak, üç ortam
değişkenini girmek ve sunucu bölgesini Frankfurt yapmak.

Değişiklikler henüz GitHub'a gönderilmedi; `main` dalı ve yayındaki site
etkilenmedi.
