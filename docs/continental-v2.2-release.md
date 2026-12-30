# Continental Professional Photography V2.2.0

V2.2, `v2.1.0` etiketindeki `6ce432f` commit’inden geliştirildi. Yerel sürüm `continental-v2.2` dalında `v2.2.0` etiketiyle kayıtlıdır. On üç profesyonel stok fotoğraf marka mimarisi, ürün kategorileri, stratejik tedarik ve ticari iş ortaklığı için kullanıldı. Depo fotoğrafı, ana sayfadaki ticari operasyonlar bölümünde yer alır. Yerel önizleme [Türkçe](http://127.0.0.1:4173/tr/) ve [İngilizce](http://127.0.0.1:4173/en/) olarak açılır.

## Fotoğraf teslimi

- Arşivdeki 13 orijinal JPEG, dosya adları ve SHA-256 özetleriyle korundu.
- Her fotoğraf için masaüstü ve mobil odak noktaları ayrı seçildi. İki genişlik ve iki format kullanılarak 104 responsive dosya üretildi. Öne çıkan fotoğrafın 16:9 paylaşım kadrajı için iki dosya daha hazırlandı.
- Tarayıcı, ekran boyutu ve piksel yoğunluğuna göre ilgili AVIF veya WebP dosyasını seçer. İlk açılış fotoğrafı öncelikli, aşağıdaki fotoğraflar gecikmeli yüklenir.
- Fotoğraflar iki dilde temsili stok olarak işaretlendi. Orijinal boyutlar, fotoğrafçı kredileri, kaynak URL’leri ve lisans bilgileri [merkezi görsel envanterinde](continental-media.md) kayıtlıdır.

## Teknik doğrulama

- TypeScript tip kontrolü, üretim derlemesi ve statik dışa aktarım başarılı.
- Yerel statik önizlemede formlar test modunda ve `noindex` etkin.

- Yerel üretim sunucusunda 22 adres HTTP 200 döndürdü. 1920 × 1080 masaüstü, 768 × 1024 tablet ve 390 × 844 mobil boyutlarında 66 adres ve ekran boyutu birleşimi geçti.
- 24 axe-core WCAG A ve AA taramasında otomatik ihlal bulunmadı.
- 13 fotoğrafın tamamı masaüstü ve mobil Chrome’da AVIF olarak açıldı. Açılış görselinin WebP alternatifi doğrulandı.
- İleri ve geri kaydırma, yatay portföy, fare ve dokunmayla 3D küre, WebGL alternatifi ve azaltılmış hareket doğrulandı.
- Tam ekran menü, TR/EN geçişi, form taslağının korunması, PDF indirme ve test gönderimi tarayıcıda doğrulandı. Üretim sunucusunun teklif API’si de örnek verilerle test sonucu döndürdü.

## Lighthouse

Ölçüm, yerel Türkçe ana sayfada Chrome 159 ve Lighthouse 13.9.1 ile yapıldı. Mobil profil simülasyon kullanır.

| Profil | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Masaüstü | 100 | 100 | 100 | 66 | 0,5 sn | 0 | 0 ms |
| Mobil | 94 | 100 | 100 | 66 | 2,5 sn | 0 | 190 ms |

SEO puanı, yerel önizlemenin `noindex, nofollow` ve robots tarama ayarlarından etkilenir.

## Ekran kayıtları

- [Masaüstü MP4](../release/previews/kayabas-v2.2-desktop-preview.mp4) · 1920 × 1080, 30 FPS, 83,53 sn
- [Mobil MP4](../release/previews/kayabas-v2.2-mobile-preview.mp4) · 390 × 844, 30 FPS, 49,27 sn

Kayıtlar yerel Chrome önizlemesinden alındı ve oynatma hızı korunarak 30 FPS H.264 MP4 biçimine kodlandı. Her iki dosyanın tamamı çözümlenerek oynatılabilirliği doğrulandı. Akışta açılış, ileri ve geri kaydırma, altı ürün kategorisi, 3D küre, operasyonlar, tam ekran menü, iç sayfalar, TR/EN geçişi, örnek verilerle ticari talep ve PDF çıktısı ile altbilgi yer alır.
