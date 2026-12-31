# Premium Immersive Art Direction V2.3.0

V2.3, `523c9f7` commit’indeki V2.2.0 üzerinden geliştirildi ve yerel `v2.3.0` etiketiyle kaydedildi. Ana sayfada sağ kenara açılan giriş, tam ekran ticaret ve tam genişlikte iş ortaklığı sahneleri, geniş ürün şeridi ve tedarik için iki sütunlu editoryal düzen yer alır. Mobilde tam ekran sahneler için ayrı 5:8 kadrajlar kullanılır. Fotoğraflar V2.2’deki 13 stok görselden gelir ve temsili olarak işaretlenir.

Fotoğraf maskesi, parallax ve başlık geçişleri mevcut GSAP ScrollTrigger altyapısını kullanır. Mobilde hareket açılış ve iki geniş fotoğraf sahnesine odaklanır. Dünya küresi daha geniş bir sahne, yönlü ışık ve yörünge çizgisiyle sunulur. Önizleme [Türkçe](http://127.0.0.1:4173/tr/) ve [İngilizce](http://127.0.0.1:4173/en/) olarak yerelde çalışır.

## Doğrulama

- Tip kontrolü, üretim derlemesi ve statik dışa aktarım geçti. 22 TR/EN adres HTTP 200 döndürdü. Yerel önizlemede `noindex` ve form test modu etkin.
- İki dilde ana sayfa masaüstü, tablet ve mobilde kontrol edildi. Altı axe-core taramasında ihlal bulunmadı. Dikey fotoğraf seçimi, ileri ve geri maske hareketi, yatay portföy, fare ve dokunmatik küre, WebGL alternatifi ve azaltılmış hareket doğrulandı.
- Tam ekran menü, TR/EN geçişi, ticari talep ve PDF indirme tarayıcı testlerinden geçti.

| Lighthouse profili | Performans | Erişilebilirlik | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: |
| Masaüstü | 99 | 100 | 0,6 sn | 0 | 0 ms |
| Mobil simülasyonu | 91 | 100 | 2,5 sn | 0 | 280 ms |

## Ekran kayıtları

- [Masaüstü MP4](../release/previews/kayabas-v2.3-desktop-preview.mp4) · 1920 × 1080, 30 FPS, 68,57 sn
- [Mobil MP4](../release/previews/kayabas-v2.3-mobile-preview.mp4) · 390 × 844, 30 FPS, 49,27 sn

Gerçek Chrome oturumundan alınan iki kayıt, oynatma hızı korunarak H.264 MP4 formatında kodlandı ve baştan sona çözümlenerek doğrulandı. Kayıtlar açılışı, ileri ve geri kaydırmayı, ürün portföyünü, küre etkileşimini, operasyonları, tam ekran menüyü, iç sayfaları, TR/EN geçişini, örnek verilerle ticari talep ve PDF indirmeyi ve altbilgiyi kapsar.
