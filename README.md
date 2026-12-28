# Kayabaş Makina Dış Ticaret

Bağımsız kurumsal B2B web sitesi projesi. V1.5, mevcut Türkçe ve İngilizce arayüzlere doğrulamalı formlar, teklif PDF çıktısı ve statik demo desteği ekler.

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
pnpm start --hostname 127.0.0.1 --port 3105
```

Üretim önizlemesi yerelde `http://127.0.0.1:3105/tr` ve `http://127.0.0.1:3105/en` adreslerinde çalışır.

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

`.env.example`, yerel yapılandırma için `.env.local` dosyasına kopyalanabilir. `SITE_URL` doğrulanmış HTTPS ana adresidir. Derlemede bu adres sağlandığında `canonical` ve `hreflang` bağlantıları üretilir. `SITE_INDEXABLE=true` yalnızca yayın onayının ardından doğrulanmış `SITE_URL` ile birlikte kullanılır. Varsayılan derleme taramayı ve dizine eklemeyi kapatır. Dizine ekleme açıldığında site haritasında 22 yerelleştirilmiş adres ve dil eşleri yer alır.

GEO ve yapılandırılmış veri çalışması, doğrulanmış firma bilgileri ve onaylı çok dilli içerik hazır olduğunda yapılacaktır. Lighthouse 90+ performans hedefi, yayın öncesi ölçümler için geçerlidir.

Onaylı firma ve iletişim bilgileri `src/data/company.ts`, ürün ve ürün katalogları `src/data/portfolio.ts`, haber ve kurumsal dokümanlar `src/data/publications.ts` üzerinden eklenir. İçerikler tip kontrollüdür ve ileride aynı veri sözleşmelerini kullanan bir CMS bağlanabilir.

## Formlar ve SMTP

Dört adımlı teklif taslağı `sessionStorage` ile aynı sekmede tutulur. PDF ve pano özeti tarayıcıda üretilir. Sunuculu önizleme varsayılan olarak `FORM_DELIVERY=test` kullanır. Bu modda sunucu formu doğrular ve arayüz e-posta gönderilmediğini bildirir. `FORM_DELIVERY=live`, eksiksiz ve onaylı `SMTP_HOST`, `SMTP_PORT`, `SMTP_TLS`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` ve `SMTP_TO` değerleriyle etkinleştirilir. `SMTP_TLS=implicit` örtük TLS, `SMTP_TLS=starttls` zorunlu STARTTLS kullanır. `SMTP_FROM` doğrulanmış göndereni, `SMTP_TO` kurumun talep posta kutusunu belirtir.

Gizli SMTP bilgileri yerelde `.env.local` dosyasından veya hosting ortamının gizli ayarlarından sağlanır. Ters vekil arkasında `FORM_ORIGIN` ile sitenin görünen HTTPS kök adresini belirtin. Uç nokta aynı kaynak denetimi, honeypot, istek boyutu sınırı ve işlem başına istek sınırlaması uygular. Çok örnekli dağıtımda ortak hız sınırını ters vekilde veya hizmetin giriş katmanında tanımlayın.

## Statik demo ve hosting seçenekleri

- **GitHub Pages proje demosu** için `SITE_BASE_PATH` değerini `/depo-adi` biçiminde ayarlayıp `pnpm export:demo` çalıştırın. Derleme `out/` klasörünü ve GitHub Pages’in `_next` varlıklarını servis etmesi için `.nojekyll` dosyasını üretir. Müşteri demosu için bu klasörün içeriği Pages artefaktı olarak kullanılabilir. Özel alan adının kökünde `SITE_BASE_PATH` boş bırakılır.
- **FTP veya dosya tabanlı hosting** için aynı `out/` çıktısı hedef dizine uygun `SITE_BASE_PATH` ile oluşturulur. Statik sunucunun dizinlerde `index.html` servis etmesi gerekir. FTP erişimi şifreli FTPS veya SFTP desteğiyle kullanılabilir. Statik demo form verisi iletmez ve test modu bilgisi her formda görünür.
- **Gerçek form teslimi** için Node.js destekleyen bir hosting ortamında `pnpm build` ve `pnpm start` kullanılır. Gönderim, SMTP ayarlarıyla çalışır. GitHub Pages veya yalnızca dosya sunan FTP hostingi bu sunucu uç noktasını çalıştırmaz.

Statik demo her zaman `noindex` olarak derlenir. Node.js önizlemesi de varsayılan olarak dizine kapalıdır. Bu sürümde herhangi bir dağıtım yapılmadı.

## Görsel ve etkileşim kaynakları

- Zephyr’deki serif ve sans serif vurgu karşıtlığı ana başlığa, Umbral’daki kamera yaklaşması ve tipografik duraklar fotoğraf sahnelerine, Selene’deki katmanlı parallax ve kaydırma kontrollü akış dünya ve lojistik sahnelerine uyarlandı. [Zephyr](https://www.scrolltide.co/templates/zephyr) · [Umbral](https://www.scrolltide.co/templates/umbral) · [Selene](https://www.scrolltide.co/templates/selene)
- Dokuz sahne görseli `07_EXPORT/web-assets` altından alınan 1670–1672 × 941–942 piksel PNG kaynaklardan üretildi. `Hero Cargo Ship.png`, gemi görselinin kaynak adıdır. Tam boy WebP ve AVIF kopyaları ile gemi görselinin 930 piksel mobil seçenekleri hazırlandı. `01_LOGO` boş olduğu için ortak gezinmede firma adı metin olarak gösterilir. Sahne görselleri konsept görselleridir.
- Dünya dokularında NASA Earth Observatory’nin Blue Marble Next Generation gündüz görüntüsü ve Black Marble 2016 gece görüntüsü kullanılır. Altın yaylar temsili rotalardır. [Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/) · [Black Marble](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
- Küredeki bağımsız bulut katmanı NASA Goddard Space Flight Center, Reto Stöckli ve Robert Simmon’un Blue Marble bulut dokusunu kullanır. [NASA Blue Marble](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/)
- Dünya küresinin WebGL modülü sahneye yaklaşınca yüklenir. WebGL2 kullanılamazsa kaynak dünya görseli gösterilir. Lojistik sahneleri geniş ekranda sabitlenir ve kaydırmayla yatay ilerler. Küçük ekranda ve azaltılmış hareket tercihinde sayfa doğal dikey akışı kullanır.
- Azaltılmış hareket tercihinde fareye bağlı hareket ve kaydırmalı sahne örtüşmesi devre dışıdır. Orijinal logo sağlanana kadar ortak gezinmede firma adı ve tarayıcı sekmesinde geçici bir K simgesi kullanılır.
