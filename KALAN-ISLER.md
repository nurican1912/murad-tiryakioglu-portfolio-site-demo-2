# Kalan İşler

Bilinen ve bilinçli olarak ertelenmiş maddeler. Hiçbiri yayına engel değil.

---

## A. Yönetim güvenliği ve dayanıklılığı

Panel çalışıyor ve doğru kurulmuş (şifre `scrypt` ile saklanıyor, çerez imzalı,
karşılaştırmalar sabit süreli, yetki kontrolü sunucuda). Aşağıdakiler
"profesyonel yönetim paneli" setini tamamlayan eksikler.

### A1. Giriş denemesi sınırı yok — **öncelik: yüksek**
Panel adresini bilen biri sınırsız şifre deneyebiliyor. `scrypt` yavaş olduğu
için saldırı zor ama imkânsız değil. Beklenen davranış: 5 hatalı denemeden
sonra geçici kilit.
*Tahmini iş: yarım gün. Gerçek bir güvenlik açığını kapatır.*

### A2. Oturum iptal edilemiyor — **öncelik: orta**
Çerez imzalı ama sunucuda kaydı yok. Çerez sızarsa 12 saatlik süre dolana kadar
geçerli kalır; "tüm oturumları kapat" denemiyor.
*Çözüm: sunucu tarafında oturum tablosu.*

### A3. İki faktörlü doğrulama yok — **öncelik: düşük-orta**
Bugün yönetim panelleri için beklenen bir özellik. Bu ölçekte (tek kullanıcılı
akademik portfolyo) abartı sayılabilir.

### A4. Şifre sıfırlama yok — **öncelik: orta**
Bilerek ertelendi. Şu an şifre unutulursa ortam değişkeninden elle sıfırlama
gerekir — "teslim edip çekilme" hedefiyle çelişir.
*E-posta servisiyle çözülür (Resend ücretsiz katmanı yeterli).*

### A5. Sürüm geçmişi yok — **öncelik: yüksek**
Silinen kayıt 30 gün arşivde bekliyor, ama **düzenlenen** metnin eski hâli
tutulmuyor. Hoca biyografiyi bozarsa geri alamıyor. Profesyonel CMS'lerde alan
bazında geçmiş vardır.
*Teslim edip çekilme hedefine doğrudan hizmet eder.*

### A6. Denetim kaydı yok — **öncelik: düşük**
Kim ne zaman neyi değiştirdi kaydı yok. Tek kullanıcı olduğu için düşük öncelikli.

---

## B. Mobil ve görsel (DEGISIKLIK.md Bölüm 9'dan)

- **`md:` kırılım bandı boş** (768–1024 px). Düzen 640'tan doğrudan 1024'e
  atlıyor; tablet ve dik duran küçük dizüstülerde gözden geçirilmeli.
- **Menü kırılım noktası** (1280 px) gözden geçirilmedi — altındaki her ekran
  hamburger kullanıyor.
- **Görsel kırpma aracı yok.** Yüklemeden önce oran ve çözünürlük kontrolü var,
  uyarı veriyor, ama kullanıcıya kırptırmıyor.
- **Satın alma menüsünün** dar ekranda taşmadığı doğrulanmadı.
- **Mobil menüde odak tuzağı yok** (Escape ile kapanma eklendi).
- **Panelden "tüm içeriği dosya olarak indir"** yedekleme eklenmedi.

---

## C. İçerik (kullanıcının bilerek ertelediği)

- Yüksek çözünürlüklü portre (şu an 400×400) ve kitap kapakları (3'ü 220 px)
- Kapak oran uyumsuzluğu (`yerli-uretim` 220×275, 2:3 değil)
- Akademik Girişimler'deki çalışmayan buton (adres boş — panelden doldurulacak)
- Yanlış ders belgesi (Başkent Üniversitesi PDF'i — panelden düzeltilecek)

---

## D. Sonraki sürüm fikirleri

- CV/PDF indirme
- Tez danışmanlıkları bölümü
- Konuşmalar ve basında yer alma
- Duyuru/blog akışı
- "Danışmanlık Hizmetleri" sayfası (mimari buna hazır)
- İletişim formunun gerçekten mail göndermesi
