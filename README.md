# Kayabaş Makina Dış Ticaret

Bağımsız kurumsal B2B web sitesi projesi. V2.0, Türkçe ve İngilizce siteyi tasarım onayı için GitHub Pages müşteri önizlemesi olarak paketler.

## Yerel geliştirme

Node.js 22.13+ ve pnpm 11.25.0 kullanılır.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Geliştirme adresi `http://localhost:3000` üzerindeki `/` yolu, varsayılan Türkçe ana sayfaya (`/tr`) yönlenir. İngilizce ana sayfa `/en` adresindedir.

```sh
pnpm typecheck
pnpm build
pnpm start --hostname 127.0.0.1 --port 3107
```

Üretim önizlemesi yerelde `http://127.0.0.1:3107/tr` ve `http://127.0.0.1:3107/en` adreslerinde çalışır.

## Klasör yapısı

| Yol | Sorumluluk |
| --- | --- |
| `src/app/[locale]/page.tsx` ve `src/app/[locale]/[slug]/page.tsx` | Ana sayfa ve iç sayfalar için ayrı Next.js giriş noktaları ve statik adres üretimi |
| `src/app/[locale]/layout.tsx` | Dile göre belge yerleşimi ve HTML `lang` değeri |
| `src/app/robots.ts`, `src/app/sitemap.ts` | Tarama kuralları ve çok dilli site haritası |
| `src/i18n/` | Dil ayarları, yerelleştirilmiş adresler ve tip kontrollü metinler |
| `src/components/` | Ortak üst menü, dil seçici, altbilgi ve bağlantılar |
| `src/components/home/` | Ana sayfa sahneleri, GSAP ve Lenis akışı, Three.js dünya küresi |
| `src/components/interior/` | İç sayfalar, formlar ve kaydırma hareketleri |
| `src/data/` | Merkezi firma, iletişim, sosyal medya, ürün, yayın ve doküman verileri |
| `src/app/api/enquiries/`, `src/lib/server/` | Sunucuda form doğrulama ve SMTP teslimi |
| `src/app/globals.css`, `public/fonts/` | Tasarım değişkenleri, tipografi ve yerel WOFF2 fontları |
| `public/media/` | WebP ve AVIF sahne görselleri, WebGL dokuları |
| `src/config/`, `src/lib/seo.ts` | Site adresi, dizine ekleme ayarı ve sayfa metaverileri |
| `next.config.ts`, `postcss.config.mjs` | AVIF ve WebP desteği, kök yönlendirmesi ve Tailwind CSS |

Sayfa kimlikleri ve iki dildeki adresler `src/i18n/routes.ts` dosyasında tanımlanır. Yeni bir dil eklerken `locales.ts`, `routes.ts` ve `messages.ts` dosyalarını güncelleyin. Dil seçici, sayfa kimliğini kullanarak aynı içeriğin diğer dildeki adresini açar. `SiteLink` bileşenine site içi adresleri kökten başlayan yollarla, site dışı adresleri mutlak HTTP(S) URL’leriyle verin. Site içi bağlantılar aynı sekmede, site dışı bağlantılar yeni sekmede açılır.

## SEO ve yayın ayarları

`.env.example`, yerel yapılandırma için `.env.local` dosyasına kopyalanabilir. Doğrulanmış ana HTTPS adresini, alt yol içermeyen bir origin olarak `SITE_URL` ile derleme sırasında verin. Kök dizindeki Node derlemesi bu adresten her sayfanın kendi canonical URL’sini, karşılıklı `tr` ve `en` dil eşlerini, Türkçe sayfaya yönelen `x-default` bağlantısını ve Open Graph görsel URL’sini üretir. Yerel önizlemede `SITE_URL` boş bırakılır. Statik müşteri demosu, ortam değerleri verilse bile canonical ve dizine ekleme yapılandırmasını kullanmaz. [Google çok dilli sayfa rehberi](https://developers.google.com/search/docs/specialty/international/localized-versions)

`SITE_INDEXABLE=true` yayın ve dizine ekleme onayıyla birlikte kullanılır. `SITE_CRAWL_SEARCH` Googlebot, Bingbot, OAI-SearchBot ve diğer arama tarayıcılarının grubunu yönetir. `SITE_CRAWL_TRAINING` GPTBot ve kodda listelenen model eğitimi ile veri toplama amaçlı kullanıcı aracı grubunu bağımsız yönetir. Üretim varsayılanı aramaya izin verir, eğitim grubunu kapalı tutar. Özel tarayıcı grupları `src/config/site.ts` dosyasındadır. Arama erişimi etkinse, XML site haritası 22 adresi dil eşleriyle listeler. [OpenAI tarayıcıları](https://developers.openai.com/api/docs/bots)

Müşteri demosu `noindex, nofollow` içerir. Genel erişime açılan bir demoda arama tarayıcılarının `noindex` etiketini okuyabilmesi gerekir. Bir alt dizinde barındırılan demoda tarama kuralları host kökündeki `robots.txt` üzerinden geçerlidir. Gizli demo için hosting erişim kontrolü kullanın. [Google noindex rehberi](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

### GEO, AEO ve yapılandırılmış veri

Firma adı ve tanımı `src/data/company.ts` üzerinden yönetilir. Başlık, açıklama, talep adımları ve temsili rota bilgileri ilk HTML’de bulunur. Mevcut sayfa kompozisyonlarındaki metinler, ziyaretçilerin faaliyetin kapsamı, tedarik hazırlığı, ithalat ve ihracat talepleri, teklif özeti ve iş ortaklığı başvurusu hakkındaki sorularına yanıt verir.

| Sayfa | Türkçe soru | English question |
| --- | --- | --- |
| Faaliyet Alanları | Kayabaş Makina Dış Ticaret hangi alanlarda faaliyet gösteriyor? | What areas does Kayabaş Makina Foreign Trade cover? |
| Ürün Portföyü | Uluslararası ürün tedarik süreci nasıl işliyor? | How do I prepare an international sourcing request? |
| İthalat ve İhracat | İthalat ve ihracat talepleri nasıl iletiliyor? | How do I submit an import or export enquiry? |
| Teklif Talebi | Teklif talebi nasıl oluşturuluyor? | How do I create a quote request? |
| İş Ortaklığı | İş ortaklığı başvurusu nasıl yapılıyor? | How do I apply for a business partnership? |

| Sayfa | Türkçe arama niyeti | English search intent |
| --- | --- | --- |
| Faaliyet Alanları | Dış ticaret, uluslararası ticaret | International trade |
| Ürün Portföyü | Endüstriyel ürün tedariki | Industrial sourcing, industrial procurement |
| İthalat ve İhracat | İthalat ve ihracat talebi | Import and export request |
| Tedarik ve Lojistik | Tedarik zinciri planlaması | Global supply chain planning |
| İş Ortaklığı | Endüstriyel iş ortaklığı başvurusu | International business partnership enquiry |
| Teklif Talebi | B2B teklif taslağı ve PDF özeti | B2B quote draft and PDF summary |

Konu eşlemesi Türkçe ve İngilizce terim araştırmasına, yayınlanan içeriklere ve form seçeneklerine dayanır. Şirketin fiilî hizmet kapsamı için onaylı kayıtlar beklenir. [T.C. Ticaret Bakanlığı ihracat rehberi](https://ticaret.gov.tr/gumruk-islemleri/sikca-sorulan-sorular/ticari/ihracat) · [T.C. Ticaret Bakanlığı lojistik rehberi](https://etbis.ticaret.gov.tr/tr/Home/ETicaretAkademisi/lojistik-stratejisinin-kurgulanmas%C4%B1) · [U.S. International Trade Administration tedarik zinciri rehberi](https://www.trade.gov/supply-chain-services)

JSON-LD, şirket ve site kimliğini ilgili sayfa türüne bağlar. `BreadcrumbList` kesin origin ile, `Service`, `Product` ve `Article` yalnızca ilgili sayfada gösterilen onaylı kayıtlar gerçek veri koleksiyonlarına eklendiğinde oluşur. Firma ve hizmet bilgileri `src/data/company.ts`, ürünler `src/data/portfolio.ts`, haber ve dokümanlar `src/data/publications.ts` üzerinden yönetilir. [Yapılandırılmış veri kuralları](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

`SITE_LLMSTXT=true`, aramaya açık onaylı üretim derlemesinde deneysel `/llms.txt` rehberini etkinleştirir. Bu dosya arama sıralaması veya yapay zekâ görünürlüğü garantisi vermez. [Google yapay zekâ arama rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### Yayın onayından sonra

1. Nihai alan adını, DNS erişimini ve TLS sertifikasını doğrulayın. HTTP ve diğer alan adı varyantlarını HTTPS canonical hosta kalıcı olarak yönlendirin. Yönlendirmelerde dil yolunu ve sorguyu koruyun. `SITE_URL` değerinin üretim hostuyla eşleştiğini doğrulayın. [Google canonical rehberi](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
2. Google Search Console’da Domain mülkünü oluşturup Google’ın verdiği DNS kaydını ekleyin. İki dilin URL’lerini URL Denetleme ile kontrol edin ve üretim `/sitemap.xml` adresini Site Haritaları bölümünden gönderin. [Search Console mülkiyet doğrulama](https://support.google.com/webmasters/answer/9008080) · [XML site haritası gönderimi](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. Bing Webmaster Tools’ta doğrulanmış siteyi içe aktarın veya Bing’in verdiği yöntemle doğrulayın. Aynı XML dosyasını Bing site haritası bölümünden gönderin. [Bing Webmaster Tools site doğrulama](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
4. IndexNow için üretim hostu adına gerçek bir anahtar oluşturun ve anahtar dosyasını aynı hosttan servis edin. Yayın, güncelleme veya kaldırma sonrasında değişen üretim URL’lerini IndexNow’a bildirin. [IndexNow kurulum rehberi](https://www.indexnow.org/documentation)
5. Google Analytics 4 için onaylı mülkte üretim alan adına ait Web veri akışını oluşturun. Verilen Ölçüm Kimliğini ve gerekli izin ayarlarını uygulayın. Tek sayfa gezinmesinde sayfa görüntülemelerini ve izin durumunu DebugView ile doğrulayın. [GA4 kurulumu](https://support.google.com/analytics/answer/9304153)

## Formlar ve SMTP

Dört adımlı teklif taslağı `sessionStorage` ile aynı sekmede tutulur. PDF ve pano özeti tarayıcıda üretilir. Sunuculu önizleme varsayılan olarak `FORM_DELIVERY=test` kullanır. Bu modda sunucu formu doğrular ve arayüz e-posta gönderilmediğini bildirir. `FORM_DELIVERY=live`, eksiksiz ve onaylı `SMTP_HOST`, `SMTP_PORT`, `SMTP_TLS`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` ve `SMTP_TO` değerleriyle etkinleştirilir. `SMTP_TLS=implicit` örtük TLS, `SMTP_TLS=starttls` zorunlu STARTTLS kullanır. `SMTP_FROM` doğrulanmış göndereni, `SMTP_TO` kurumun talep posta kutusunu belirtir.

Gizli SMTP bilgileri yerelde `.env.local` dosyasından veya hosting ortamının gizli ayarlarından sağlanır. Ters vekil arkasında `FORM_ORIGIN` ile sitenin görünen HTTPS kök adresini belirtin. Uç nokta aynı kaynak denetimi, honeypot, istek boyutu sınırı ve işlem başına istek sınırlaması uygular. Çok örnekli dağıtımda ortak hız sınırını ters vekilde veya hizmetin giriş katmanında tanımlayın.

## Statik demo ve hosting seçenekleri

- **GitHub Pages proje demosu** için `SITE_BASE_PATH` değerini `/depo-adi` biçiminde ayarlayıp `pnpm export:demo` çalıştırın. Derleme `out/` klasörünü ve GitHub Pages’in `_next` varlıklarını servis etmesi için `.nojekyll` dosyasını üretir. Müşteri demosu için bu klasörün içeriği Pages artefaktı olarak kullanılabilir. Özel alan adının kökünde `SITE_BASE_PATH` boş bırakılır.
- **FTP veya dosya tabanlı hosting** için aynı `out/` çıktısı hedef dizine uygun `SITE_BASE_PATH` ile oluşturulur. Statik sunucunun dizinlerde `index.html` servis etmesi gerekir. FTP erişimi şifreli FTPS veya SFTP desteğiyle kullanılabilir. Statik demo form verisi iletmez ve test modu bilgisi her formda görünür.
- **Gerçek form teslimi** için Node.js destekleyen bir hosting ortamında `pnpm build` ve `pnpm start` kullanılır. Gönderim, SMTP ayarlarıyla çalışır. GitHub Pages veya yalnızca dosya sunan FTP hostingi bu sunucu uç noktasını çalıştırmaz.

Statik demo her zaman `noindex` olarak derlenir. Node.js önizlemesi de varsayılan olarak dizine kapalıdır.

### GitHub Pages otomatik dağıtımı

Bağımsız depoda Pages kaynağını **GitHub Actions** olarak seçin. `.github/workflows/pages.yml`, `main` güncellemelerinde ve elle başlatıldığında kilitli bağımlılıkları kurar, tip kontrolünü çalıştırır ve statik çıktıyı Pages'e yükler. `actions/configure-pages` çıktısındaki `base_path`, Next.js `basePath` ve yerel varlık yolları için kullanılır. Next.js, `_next` dosyalarına da bu alt yolu uygular. Ayrı bir CDN `assetPrefix` ayarı gerekmez.

Önizleme depo adı `kayabas-dis-ticaret` için yerel dağıtım paketi `SITE_BASE_PATH=/kayabas-dis-ticaret` ile üretilir. Statik çıktı sunucu API'si veya SMTP gerektirmez. Dil sayfaları dizin bazlı `index.html` dosyaları olarak servis edilir. Bağlantıyı bilen kişiler önizlemeyi açabilir. `noindex, nofollow` tarama ve dizine ekleme yönergeleridir. Erişim kısıtlaması gerektiğinde kimlik doğrulaması sunan bir barındırma ortamı gerekir.

## Görsel ve etkileşim kaynakları

- Zephyr’deki serif ve sans serif vurgu karşıtlığı ana başlığa, Umbral’daki kamera yaklaşması ve tipografik duraklar fotoğraf sahnelerine, Selene’deki katmanlı parallax ve kaydırma kontrollü akış dünya ve lojistik sahnelerine uyarlandı. [Zephyr](https://www.scrolltide.co/templates/zephyr) · [Umbral](https://www.scrolltide.co/templates/umbral) · [Selene](https://www.scrolltide.co/templates/selene)
- Dokuz sahne görseli `07_EXPORT/web-assets` altından alınan 1670–1672 × 941–942 piksel PNG kaynaklardan üretildi. `Hero Cargo Ship.png`, gemi görselinin kaynak adıdır. Tam boy WebP ve AVIF kopyaları ile gemi görselinin 930 piksel mobil seçenekleri hazırlandı. `01_LOGO` boş olduğu için ortak gezinmede firma adı metin olarak gösterilir. Sahne görselleri konsept görselleridir.
- Dünya dokularında NASA Earth Observatory’nin Blue Marble Next Generation gündüz görüntüsü ve Black Marble 2016 gece görüntüsü kullanılır. Altın yaylar temsili rotalardır. [Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/) · [Black Marble](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
- Küredeki bağımsız bulut katmanı NASA Goddard Space Flight Center, Reto Stöckli ve Robert Simmon’un Blue Marble bulut dokusunu kullanır. [NASA Blue Marble](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/)
- Dünya küresinin WebGL modülü sahneye yaklaşınca yüklenir. WebGL2 kullanılamazsa kaynak dünya görseli gösterilir. Lojistik sahneleri geniş ekranda sabitlenir ve kaydırmayla yatay ilerler. Küçük ekranda ve azaltılmış hareket tercihinde sayfa doğal dikey akışı kullanır.
- Azaltılmış hareket tercihinde fareye bağlı hareket ve kaydırmalı sahne örtüşmesi devre dışıdır. Orijinal logo sağlanana kadar ortak gezinmede firma adı ve tarayıcı sekmesinde geçici bir K simgesi kullanılır.
