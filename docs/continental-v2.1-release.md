# Continental Global Commerce V2.1.0

V2.1, Dış Ticaret projesinin kararlı `v2.0.0` etiketindeki `bc70c30` commit’inden ayrı bir yerel çalışma kopyasında geliştirildi. Yerel sürüm `continental-v2.1` dalında `v2.1.0` etiketiyle kayıtlıdır. Continental sistemi sekiz ana sayfa sahnesine ve mevcut 22 TR/EN adrese uygulandı. Yerel statik önizleme [Türkçe](http://127.0.0.1:4173/tr/) ve [İngilizce](http://127.0.0.1:4173/en/) olarak açılır. Statik dosyalar `out/` klasöründedir.

## İçerik ve görseller

Portföyde yer alan altı kategori ile yedi adımlı tedarik modeli önizleme içeriğidir ve firma onayı beklediği sayfada belirtilir. Dünya küresindeki işaret Türkiye’yi coğrafi referans olarak gösterir. Ticari bağlantılar için doğrulanmış ülke verisi beklenir.

Fotoğraf arşivinde `KAYABAS_DIS_TICARET/09_CONTINENTAL_V2` klasörü oluşturuldu. Beklenen 13 dosyanın adları, kullanım yerleri ve kullanılan uydu dokusunun kaynak bilgileri [görsel envanterinde](continental-media.md) yer alır.

## Teknik kontroller

- Tip kontrolü ve Next.js üretim derlemesi tamamlandı.
- 22 TR/EN adres hem yerel Next.js üretim sunucusunda hem statik dışa aktarımda HTTP 200 döndürdü. `/kayabas-dis-ticaret/` alt yolu ile ayrı statik derlemede 22 adresin tamamı, dil geçişi ve ticari talep sayfasına geçiş doğrulandı.
- Chrome’da 1920 × 1080 masaüstü, 768 × 1024 tablet ve 390 × 844 mobil boyutlarında 66 adres ve ekran boyutu birleşimi geçti. Yatay sayfa taşması ve uygulama yükleme hatası görülmedi.
- axe-core ile tüm masaüstü adreslerinde ve iki mobil ana sayfada yapılan 24 WCAG A ve AA taramasında otomatik ihlal bulunmadı.
- İleri ve geri kaydırma, klavyeyle portföy değişimi, kürenin fare ve dokunma etkileşimleri, WebGL alternatifi ve hareket azaltma tercihi doğrulandı.
- Tam ekran menü, TR/EN değişiminde form taslağının korunması, dört adımlı ticari talep, PDF indirme ve statik test gönderimi tarayıcıda doğrulandı.
- Statik çıktı yerel sunucuda çalıştırıldı. Formlar test modunda ve sayfalar `noindex` olarak işaretli.
- Sunucu önizlemesindeki iletişim, iş ortaklığı ve ticari talep uç noktaları örnek verilerle `test` döndürdü.
- Logo dosyası yerel marka arşivindeki kaynakla SHA-256 düzeyinde eşlendi.

## Lighthouse

Chrome 159 ve Lighthouse 13.9.1 ile yerel Türkçe ana sayfada ölçüldü. Mobil ölçüm Lighthouse simülasyonunu kullanır.

| Profil | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Masaüstü | 100 | 100 | 100 | 66 | 0,4 sn | 0 | 20 ms |
| Mobil | 95 | 100 | 100 | 66 | 1,2 sn | 0 | 250 ms |

SEO puanı, önizlemede korunan `noindex, nofollow` ve robots tarama engeli nedeniyle düştü.


## Ekran kayıtları

- [Masaüstü önizlemesi](../release/previews/kayabas-v2.1-desktop-preview.mp4) · 1920 × 1080, 30 FPS, 66,03 sn
- [Mobil önizleme](../release/previews/kayabas-v2.1-mobile-preview.mp4) · 390 × 844, 30 FPS, 49,57 sn

Kayıtlar gerçek Chrome oturumundan alındı. Oynatma hızı korunarak H.264 MP4 biçiminde sabit 30 FPS’ye kodlandı. Her iki dosya baştan sona çözümlenerek oynatılabilirliği doğrulandı. Kayıtlar açılışı, ileri ve geri kaydırmayı, yatay portföyü, etkileşimli küreyi, tedarik sürecini, ticari operasyonları, tam ekran menüyü, TR/EN geçişini, iç sayfaları, örnek verilerle PDF indirmeyi ve altbilgiyi gösterir.
