# Continental V2.2 görsel envanteri

13 temsili stok fotoğraf, kullanıcının sağladığı V2.2 fotoğraf arşivinden alındı. Orijinal JPEG dosyalarının boyutları ve SHA-256 özetleri teslim edilen envanterle eşleşti. Sitedeki fotoğraflar Türkçe ve İngilizce olarak temsili stok fotoğraf diye işaretlendi. Ürün kategorileri firma onayı bekleyen önizleme kategorileridir.

Pexels lisansı site kullanımına ve görsel düzenlemeye izin verir. Fotoğrafçı kredileri ve kaynak adresleri aşağıdaki tabloda bulunur. Fotoğraflardaki kişiler, ürünler ve tesisler temsilidir. Kişi ve mülkiyet izinleri için bağımsız bir doğrulama yürütülmedi. [Pexels lisansı](https://www.pexels.com/license/)

| Orijinal dosya | Fotoğrafçı | Kaynak |
| --- | --- | --- |
| `01_Hero_Architecture.jpg` | Dylan Bueltel | [Pexels fotoğrafı](https://www.pexels.com/photo/architectural-design-of-a-modern-building-5233311/) |
| `02_Global_Commerce.jpg` | Mikhail Nilov | [Pexels fotoğrafı](https://www.pexels.com/photo/a-close-up-shot-of-people-reviewing-documents-8730981/) |
| `03_Industrial_Products.jpg` | Daniel Smyth | [Pexels fotoğrafı](https://www.pexels.com/photo/close-up-phot-of-a-cnc-milling-machine-with-metalworking-fluid-8956313/) |
| `04_Metal_Materials.jpg` | Rolled Alloys Specialty Metal Supplier | [Pexels fotoğrafı](https://www.pexels.com/photo/steel-bars-in-a-metal-box-8940820/) |
| `05_Agricultural_Products.jpg` | Swastik Arora | [Pexels fotoğrafı](https://www.pexels.com/photo/close-up-photo-of-wheat-grains-on-person-s-hand-9854639/) |
| `06_Textile_Products.jpg` | Muhammed zeya | [Pexels fotoğrafı](https://www.pexels.com/photo/monochromatic-rolls-of-fabrics-18359542/) |
| `07_Raw_Materials.jpg` | Mark Stebnicki | [Pexels fotoğrafı](https://www.pexels.com/photo/organic-cotton-shrub-in-close-up-photography-13924871/) |
| `08_Construction_Materials.jpg` | cottonbro studio | [Pexels fotoğrafı](https://www.pexels.com/photo/person-holding-wooden-tiles-7505560/) |
| `09_Strategic_Sourcing.jpg` | Sergey Sergeev | [Pexels fotoğrafı](https://www.pexels.com/photo/industrial-workers-inspecting-steel-coils-in-factory-32845682/) |
| `10_Quality_Control.jpg` | Michael Orshan | [Pexels fotoğrafı](https://www.pexels.com/photo/industrial-worker-measuring-steel-beam-width-36003961/) |
| `11_Business_Partnership.jpg` | Gustavo Fring | [Pexels fotoğrafı](https://www.pexels.com/photo/people-at-a-meeting-in-a-conference-room-4872016/) |
| `12_Trade_Operations.jpg` | Tiger Lily | [Pexels fotoğrafı](https://www.pexels.com/photo/workers-walking-along-aisle-in-warehouse-4487383/) |
| `13_Contact_Architecture.jpg` | Max Vakhtbovych | [Pexels fotoğrafı](https://www.pexels.com/photo/interior-of-hall-of-modern-office-7534179/) |

Her fotoğrafın orijinal URL’si, piksel boyutları, SHA-256 özeti ve iki dildeki açıklamaları CSV envanterinde yer alır. [Kaynak ve lisans CSV’si](continental-media-sources.csv)

## Web kopyalarını üretme

JPEG ve lisans belgeleri proje arşivindeki `09_CONTINENTAL_V2` klasöründedir. Pillow’un AVIF ve WebP destekli bir sürümüyle aşağıdaki komut kullanılabilir.

```sh
python scripts/prepare-continental-media.py ../KAYABAS_DIS_TICARET/09_CONTINENTAL_V2
```

Betik kaynak özetlerini doğrular. Elle belirlenen odak noktalarından masaüstü için 640 ve 1280 px, mobil için 480 ve 832 px genişlikte AVIF ve WebP üretir. Açılış fotoğrafı için ayrıca 1200 × 675 px, V2.3 tam ekran ticaret ve iş ortaklığı sahneleri için 1920 × 1080 px geniş kadraj ve 5:8 dikey mobil kadraj hazırlanır. Web kopyaları `public/media/continental/` altına yazılır. JPEG’ler fotoğraf arşivinde saklanır.

## Kullanılan kaynaklar

| Dosya | Kaynak | Lisans veya kullanım kaydı |
| --- | --- | --- |
| `public/media/globe/earth-day.webp` | V2.0.0 projesindeki NASA Earth Observatory Blue Marble Next Generation gündüz dokusu | NASA görsel kullanım rehberi ve kaynak atfı. [Kaynak](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/), [NASA kullanım rehberi](https://www.nasa.gov/nasa-brand-center/images-and-media/) |
| `public/media/globe/continental-preview.webp` | Aynı NASA dokusundan Türkiye merkezli statik küre | Aynı NASA kullanım rehberi ve kaynak atfı |
| `public/brand/kayabas-emblem.png`, `src/app/icon.png` | Yerel Kayabaş Makina marka arşivi, `kayabas-makina-v2.7/assets/logo/kayabas-emblem.png` | Kurumsal amblem. Kaynak PNG dosyası değiştirilmeden kopyalandı |
| Manrope, Inter, IBM Plex Mono | Mevcut yerel Manrope ve Google Fonts üzerinden temin edilen Inter ile IBM Plex Mono | SIL Open Font License 1.1. Lisans dosyaları `public/fonts/` altında |
