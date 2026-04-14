# Oquanus.com – Kapsamlı Analiz & İyileştirme Raporu

**Hazırlayan:** UI/UX & SEO Uzmanı  
**Tarih:** Nisan 2025  
**Site:** https://www.oquanus.com

---

## 1. MEVCUT DURUM ANALİZİ

### Platform
- **Altyapı:** Wix Thunderbolt (JavaScript-heavy SPA)
- **Dil:** Türkçe (kısmi İngilizce desteği)
- **Kategori:** Aquascape/Akvaryum E-Ticaret

---

## 2. SEO ANALİZİ – TESPİT EDİLEN SORUNLAR

### Kritik SEO Sorunları (Yüksek Öncelik)

| # | Sorun | Etki | Çözüm |
|---|-------|------|-------|
| 1 | **JavaScript rendering** – Sayfa içeriği JS ile yükleniyor, Googlebot ön render olmadan sayfayı göremeyebilir | YÜKSEK | SSR/pre-rendering veya statik HTML |
| 2 | **Title tag optimizasyonu eksik** – Ürün sayfalarında marka + anahtar kelime kombinasyonu yok | YÜKSEK | "SR-618 LED Akvaryum Aydınlatması - Oquanus" formatı |
| 3 | **Meta description yok/zayıf** – Çoğu sayfada özelleştirilmiş meta description bulunmuyor | YÜKSEK | Her sayfa için 150–160 karakter, anahtar kelime içeren meta |
| 4 | **Schema.org markup eksik** – Product, BreadcrumbList, Organization, FAQ şemaları yok | YÜKSEK | JSON-LD ile yapılandırılmış veri ekle |
| 5 | **Canonical URL'ler tanımsız** | ORTA | Rel=canonical her sayfada tanımlı olmalı |
| 6 | **Open Graph & Twitter Card eksik** | ORTA | Sosyal medya paylaşım görünümleri için zorunlu |
| 7 | **Sayfa hızı (Core Web Vitals)** – Wix platformu LCP, CLS sorunlarına meyilli | YÜKSEK | Görsel optimizasyonu, lazy loading, font preload |
| 8 | **Blog/içerik yok** – Organik trafik için kritik olan blog/rehber içerikleri eksik | YÜKSEK | Aquascape rehberleri, ürün incelemeleri, bitki bakım rehberleri |

### Orta Öncelik SEO Sorunları

| # | Sorun | Çözüm |
|---|-------|-------|
| 9 | **Breadcrumb navigasyonu yok** | BreadcrumbList schema + görsel breadcrumb |
| 10 | **Internal linking zayıf** | Ürün sayfaları arası, blog → ürün yönlendirmeleri |
| 11 | **Alt text optimizasyonu** | Ürün görselleri için açıklayıcı alt text (TR + EN) |
| 12 | **URL yapısı** | /product-page/ürün-adı yerine /aydınlatma/sr-618 formatı |
| 13 | **H1-H6 hiyerarşisi** | Her sayfada tek H1, alt başlıklar H2-H3 |
| 14 | **Sayfa hızı raporlama** | Google Search Console + PageSpeed Insights entegrasyonu |
| 15 | **Sitemap.xml** | Wix otomatik oluşturuyor ancak submit edilmesi gerekiyor |

### Hedef Anahtar Kelimeler (Önerilen)

**Ana Hedefler:**
- "akvaryum aydınlatma" (Yüksek hacim)
- "aquascape ürünleri" (Orta hacim, yüksek niyet)
- "led akvaryum lambası" (Yüksek hacim)
- "akvaryum bitkileri satın al" (Ticari niyet)
- "planted tank malzemeleri" (Niche, yüksek dönüşüm)

**Long-Tail Hedefler:**
- "nano aquascape kurulumu nasıl yapılır"
- "saç yosun nasıl yok edilir"
- "Bucephalandra Türkiye satın al"
- "akvaryum led ışık watt hesaplama"

---

## 3. UI/UX ANALİZİ – TESPİT EDİLEN SORUNLAR

### Kritik UX Sorunları

#### 3.1 Hero Section
- **Mevcut:** Belirsiz hero, net value proposition yok
- **Öneri:** "20 Yıllık Aquascape Uzmanlığı" başlıkla, net CTA ile güçlü hero
- **Etki:** Bounce rate %20–30 azalabilir

#### 3.2 Kategori Navigasyonu
- **Mevcut:** Kategori ayrımı yüzeysel görünüyor
- **Öneri:** İkon + görsel destekli kategori kartları (Aydınlatma, Bitkiler, Dekorlar, Kimyasallar, Ekipman)

#### 3.3 Ürün Kartları
- **Mevcut:** Temel ürün listesi
- **Öneri:**
  - Rating/yorum sayısı gösterimi
  - Badge sistemi (Yeni, Çok Satan, İndirim)
  - Quick-add sepete ekleme
  - Favori/wishlist butonu
  - Renk/varyant gösterimi

#### 3.4 Güven Elementleri
- **Mevcut:** Yeterli güven sinyali yok
- **Öneri:** 
  - "500₺ üzeri ücretsiz kargo" banner
  - SSL, güvenli ödeme rozetleri
  - "X kişi şu an bu ürüne bakıyor" (FOMO)
  - Müşteri yorumları (Google reviews entegrasyonu)
  - "20 yıllık tecrübe" sosyal proof

#### 3.5 Mobil Deneyim
- **Mevcut:** Wix responsive fakat sınırlı kontrol
- **Öneri:**
  - Sticky bottom navigation bar (mobil)
  - Swipeable ürün kartları
  - Touch-friendly filtre drawer
  - Büyük CTA butonları (min 44px)

#### 3.6 Arama & Filtreleme
- **Mevcut:** Temel arama
- **Öneri:**
  - Kategori bazlı filtreleme (fiyat, marka, ışık wattı vb.)
  - Autocomplete arama
  - "Bunu da beğenebilirsin" önerileri

### İyileştirme Fırsatları

| Alan | Öneri | Beklenen Etki |
|------|-------|---------------|
| Sepet | Slide-in cart sidebar | Daha az sayfa yüklemesi, +%15 checkout |
| Ürün detayı | Yakınlaştırılabilir görseller | +%12 dönüşüm |
| Homepage | Kategori CTA bölümü | Daha hızlı navigasyon |
| Footer | Tam bilgi, sosyal medya, ödeme yöntemleri | Güven artışı |
| Newsletter | Pop-up + footer form | E-posta listesi büyümesi |
| Testimonials | Müşteri yorumları bölümü | Sosyal kanıt, güven |
| Blog | Aquascape rehberleri | SEO + marka otoritesi |

---

## 4. PERFORMANS ÖNERİLERİ

### Core Web Vitals Hedefleri
- **LCP (Largest Contentful Paint):** < 2.5s (şu an muhtemelen 4–6s)
- **FID/INP (Interaction to Next Paint):** < 200ms
- **CLS (Cumulative Layout Shift):** < 0.1

### Teknik İyileştirmeler
1. **Görseller:** WebP formatı, next-gen image formats
2. **Font:** Preconnect + display=swap
3. **CSS:** Critical CSS inline, rest defer
4. **JS:** Code splitting, lazy loading
5. **Cache:** Uzun süreli cache headers

---

## 5. İÇERİK STRATEJİSİ ÖNERİLERİ

### Blog İçerik Takvimi (İlk 3 Ay)

**Ay 1: Temel Rehberler (SEO Temeli)**
- "Akvaryum Kurulum Rehberi – Adım Adım" → Hedef: "akvaryum nasıl kurulur"
- "En İyi Aquascape Bitkileri 2025" → Hedef: "aquascape bitkileri"
- "LED Akvaryum Lambası Nasıl Seçilir?" → Hedef: "akvaryum led lamba"

**Ay 2: Problem Çözücü İçerikler**
- "Saç Yosun (Hair Algae) Nasıl Yok Edilir?" → Hedef: "saç yosun çözümü"
- "Akvaryumda CO₂ Sistemi Kurulumu" → Hedef: "akvaryum CO2"
- "Nano Tank 20 Litre Aquascape Tasarımı" → Hedef: "nano aquascape"

**Ay 3: Ürün Odaklı İçerik**
- "SR-618 vs EvO DIY-500: Hangisini Seçmeliyim?"
- "Bucephalandra Bakımı ve Çoğaltılması"
- "Iwagumi Stili Aquascape Nasıl Yapılır?"

---

## 6. WIX UYGULAMA KILAVUZU

### Bu Tasarımı Wix'e Aktarma

**Adım 1: Renk Paleti Kurulumu (Wix Tema Editörü)**
```
Primary Blue:   #023e8a  (Ocean Deep)
Accent Teal:    #0096c7  (Teal)
Light Teal:     #48cae4  (Teal Light)
Green:          #52b788  (Plant Green)
Background:     #0a1628  (Surface Dark)
Card BG:        #111d2e  (Card)
Text:           #cde3f0  (Body Text)
Heading:        #e8f4fd  (Heading)
```

**Adım 2: Fontlar (Wix Font Kütüphanesi)**
- Başlıklar: **Montserrat Bold/ExtraBold/Black**
- Gövde metin: **Inter Regular/Medium**

**Adım 3: Header Yapısı**
- Wix → Site Header → Sticky Header aktif
- Arka plan: #0a1628 + %90 opacity + Blur efekti
- Logo: Wix logo widget (SVG tercih edilmeli)

**Adım 4: Hero Section (Wix Strips)**
- Full-width strip → Yükseklik: 100vh
- Arka plan: Dark gradient overlay
- Particle efekti için: Wix Lottie veya özel HTML embed

**Adım 5: Ürün Kategorileri**
- Wix Pro Gallery veya Repeater ile 5 kategori kartı
- Her karta hover animasyonu ekle (Wix Interactions)
- Gradient arka planlar için Box widget renk dolgu

**Adım 6: Wix Store Ürün Grid**
- Wix Store → Product Grid layout seç
- 3 sütun desktop, 2 sütun tablet, 1 sütun mobil
- Ürün kartlarına badge eklemek için Wix Store Pro özelliği

**Adım 7: SEO Ayarları (Wix SEO)**
- Her sayfa için: Site Pages → SEO (Google) sekmesi
- Sayfa başlığı, meta description, Open Graph doldurul
- Wix SEO Wiz → Yapısal veri aktifleştir
- 301 redirects: /product-page/ → /urunler/ (Wix URL redirect manager)

**Adım 8: Çerez Bildirimi**
- Wix → Site Settings → Cookies Banner
- KVKK uyumlu metin ekle

**Adım 9: Blog**
- Wix Blog uygulamasını aktifleştir
- URL yapısı: /blog/[makale-adi] olarak ayarla
- Her makale için SEO başlık + meta + Open Graph

**Adım 10: Hız Optimizasyonu (Wix)**
- Site Settings → Performance → "Accelerated Mobile Pages" aktif değilse kontrol et
- Tüm görseller WebP, max 200KB
- Wix Turbo Mode aktif (varsa)

---

## 7. ÖNCELİKLİ EYLEM PLANI

### Acil (1-2 Hafta)
- [ ] Tüm ürün sayfalarına meta title + description yaz
- [ ] Open Graph tagları ekle
- [ ] Google Search Console'a site ekle ve sitemap gönder
- [ ] Google Analytics 4 bağla
- [ ] Anasayfaya güçlü value proposition ekle (Hero)

### Kısa Vade (1 Ay)
- [ ] Schema.org Product markup ekle
- [ ] Anasayfaya müşteri yorumları bölümü ekle
- [ ] Kategori sayfaları için açıklama metinleri yaz
- [ ] İlk 5 blog yazısını yayınla
- [ ] Hız testleri yap (PageSpeed Insights) ve iyileştir

### Orta Vade (3 Ay)
- [ ] Instagram feed entegrasyonu
- [ ] E-posta pazarlama bağla (Mailchimp/Klaviyo)
- [ ] 15+ blog yazısı
- [ ] Ürün incelemeleri/yorumlar aktifleştir
- [ ] Google Shopping için product feed oluştur

### Uzun Vade (6 Ay)
- [ ] 50+ SEO odaklı blog yazısı
- [ ] Backlink stratejisi (aquascape forumları, hobiciler)
- [ ] YouTube kanal açıp video rehberler (Video SEO)
- [ ] Arama hacmi takibi ve keyword genişletme

---

## 8. RAKIP ANALİZİ – KARŞILAŞTIRMALı DEĞERLENDİRME

| Kriter | Oquanus | Önerilen Hedef |
|--------|---------|----------------|
| SEO Skoru (tahmini) | 45/100 | 75/100 |
| Sayfa Hızı | ~65/100 | >85/100 |
| Blog İçerik | Yok | 50+ makale |
| Ürün Şeması | Yok | Tüm ürünlerde |
| Sosyal Kanıt | Zayıf | Güçlü |
| Mobil UX | Temel | Optimize |

---

## 9. TASARIM SİSTEMİ ÖZETI

### Yeni Tasarım Prensipleri

1. **Derinlik** – Katmanlı karanlık arka plan, glassmorphism elementler
2. **Hareket** – Scroll reveal, hover state, counter animasyonlar
3. **Netlik** – Açık hiyerarşi, güçlü CTA'lar, net fiyat gösterimi
4. **Güven** – Rozet sistemi, rating, social proof, SSL ikonları
5. **Erişilebilirlik** – ARIA label'lar, yeterli kontrast, keyboard nav

### Renk Sistemi

Ocean teması: **Derin mavi (#023e8a) → Deniz mavisi (#0096c7) → Turkuaz (#48cae4)**  
Bitki teması: **Koyu yeşil (#2d6a4f) → Aquascape yeşili (#52b788)**  
Zemin: **#0a1628 → #0f1f38 → #162945** (katmanlı karanlık)

---

## 10. SONUÇ

Oquanus.com, güçlü bir ürün kataloğuna ve 20 yıllık sektör deneyimine sahip olmasına rağmen, dijital varlığı bu güçlü temeli yeterince yansıtmamaktadır. Yukarıdaki iyileştirmeler uygulandığında:

- **Organik trafik** 3-6 ay içinde %150–300 artış potansiyeli
- **Dönüşüm oranı** UI/UX iyileştirmeleriyle %2→%4+ hedefi
- **Marka güvenilirliği** önemli ölçüde artacak
- **Tekrarlı müşteri oranı** e-posta stratejisiyle yükselebilir

Bu tasarım prototipi, hem daha iyi kullanıcı deneyimi hem de daha güçlü bir SEO temeli sunmaktadır. Wix'e aktarım rehberi (Bölüm 6) adım adım takip edilerek bu tasarım Wix altyapısına taşınabilir.
