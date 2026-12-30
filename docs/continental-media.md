# Continental V2.1 görsel envanteri

Proje arşivindeki 07_EXPORT sahneleri önceki sürümde konsept görselleri olarak kaydedilmişti. V2.1 için aşağıdaki 13 dosyanın uygun gerçek fotoğrafı veya doğrulanmış stok lisansı bulunamadı. Önizlemede bu alanlar Continental paletiyle hazırlanmış geometrik kompozisyonlar kullanıyor.

| Beklenen dosya | Eşleştirme anahtarı | Kullanım |
| --- | --- | --- |
| 01_Hero_Architecture.jpg | hero | Ana sahne, kurumsal |
| 02_Global_Commerce.jpg | commerce | Uluslararası ticaret, medya merkezi |
| 03_Industrial_Products.jpg | industrial | Endüstriyel ürünler, ürün portföyü |
| 04_Metal_Materials.jpg | metal | Metal ürünleri |
| 05_Agricultural_Products.jpg | agriculture | Tarım ürünleri |
| 06_Textile_Products.jpg | textiles | Tekstil |
| 07_Raw_Materials.jpg | raw | Hammaddeler |
| 08_Construction_Materials.jpg | construction | Yapı malzemeleri |
| 09_Strategic_Sourcing.jpg | sourcing | Stratejik tedarik |
| 10_Quality_Control.jpg | quality | Tedarik iç sayfası, kalite kontrol |
| 11_Business_Partnership.jpg | partnership | İş ortaklığı |
| 12_Trade_Operations.jpg | operations | Ticari operasyonlar |
| 13_Contact_Architecture.jpg | contact | Ana sayfa kapanışı, iletişim |

## Arşiv ve eşleştirme

Orijinal, onaylı dosyaların arşivdeki `KAYABAS_DIS_TICARET/09_CONTINENTAL_V2` klasöründe saklanması için klasör oluşturuldu. Her dosyayla birlikte fotoğrafçı veya sağlayıcı, kaynak adresi, lisans belgesi ve varsa atıf koşulu kaydedilmeli. Web kopyasını `public/media/continental/` altına eklemek ve [merkezi kayıttaki](../src/data/continental-media.ts) ilgili `approvedFile` alanına web dosyasının adını yazmak yer tutucuyu değiştirir. Kategori ve süreç onayı, görsel dosyanın onayından bağımsızdır.

## Kullanılan kaynaklar

| Dosya | Kaynak | Lisans veya kullanım kaydı |
| --- | --- | --- |
| `public/media/globe/earth-day.webp` | V2.0.0 projesindeki NASA Earth Observatory Blue Marble Next Generation gündüz dokusu | NASA görsel kullanım rehberi ve kaynak atfı. [Kaynak](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/), [NASA kullanım rehberi](https://www.nasa.gov/nasa-brand-center/images-and-media/) |
| `public/media/globe/continental-preview.webp` | Aynı NASA dokusundan Türkiye merkezli statik küre | Aynı NASA kullanım rehberi ve kaynak atfı |
| `public/brand/kayabas-emblem.png`, `src/app/icon.png` | Yerel Kayabaş Makina marka arşivi, `kayabas-makina-v2.7/assets/logo/kayabas-emblem.png` | Kurumsal amblem. Kaynak PNG dosyası değiştirilmeden kopyalandı |
| Manrope, Inter, IBM Plex Mono | Mevcut yerel Manrope ve Google Fonts üzerinden temin edilen Inter ile IBM Plex Mono | SIL Open Font License 1.1. Lisans dosyaları `public/fonts/` altında |

Bu önizlemede profesyonel stok fotoğraf kullanılmadı. Proje arşivinden alınmış uydu dokusu yalnızca coğrafi görselleştirmede kullanılır.
