# Kayabaş Makina Dış Ticaret

Bağımsız kurumsal B2B web sitesi projesi. V1.4, V1.3 ana sayfası ile birlikte Türkçe ve İngilizce 10 iç sayfa tasarımı sunar.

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
pnpm start --hostname 127.0.0.1 --port 3104
```

Üretim önizlemesi yerelde `http://127.0.0.1:3104/tr` ve `http://127.0.0.1:3104/en` adreslerinde çalışır.

## Klasör yapısı

| Yol | Sorumluluk |
| --- | --- |
| `src/app/[locale]/[[...slug]]/` | Next.js App Router sayfa giriş noktası ve statik adres üretimi |
| `src/app/[locale]/layout.tsx` | Dile göre belge yerleşimi ve HTML `lang` değeri |
| `src/app/robots.ts`, `src/app/sitemap.ts` | Tarama kuralları ve çok dilli site haritası |
| `src/i18n/` | Dil ayarları, yerelleştirilmiş adresler ve tip kontrollü metinler |
| `src/components/` | Ortak üst menü, dil seçici, altbilgi ve bağlantılar |
| `src/components/home/` | Ana sayfa sahneleri, GSAP ve Lenis akışı, Three.js dünya küresi |
| `src/components/interior/` | İç sayfalar, onaylı içerik veri yapıları, formlar ve kaydırma hareketleri |
| `src/app/globals.css`, `public/fonts/` | Tasarım değişkenleri, tipografi ve yerel WOFF2 fontları |
| `public/media/` | WebP ve AVIF sahne görselleri, WebGL dokuları |
| `src/config/`, `src/lib/seo.ts` | Site adresi, dizine ekleme ayarı ve sayfa metaverileri |
| `next.config.ts`, `postcss.config.mjs` | AVIF ve WebP desteği, kök yönlendirmesi ve Tailwind CSS |

Sayfa kimlikleri ve iki dildeki adresler `src/i18n/routes.ts` dosyasında tanımlanır. Yeni bir dil eklerken `locales.ts`, `routes.ts` ve `messages.ts` dosyalarını güncelleyin. Dil seçici, sayfa kimliğini kullanarak aynı içeriğin diğer dildeki adresini açar. `SiteLink` bileşenine site içi adresleri kökten başlayan yollarla, site dışı adresleri mutlak HTTP(S) URL’leriyle verin. Site içi bağlantılar aynı sekmede, site dışı bağlantılar yeni sekmede açılır.

## SEO ve yayın ayarları

`.env.example`, yerel yapılandırma için `.env.local` dosyasına kopyalanabilir. `SITE_URL` doğrulanmış HTTPS ana adresidir. Derlemede bu adres sağlandığında `canonical` ve `hreflang` bağlantıları üretilir. `SITE_INDEXABLE=true` yalnızca yayın onayının ardından doğrulanmış `SITE_URL` ile birlikte kullanılır. Varsayılan derleme taramayı ve dizine eklemeyi kapatır. Dizine ekleme açıldığında site haritasında 22 yerelleştirilmiş adres ve dil eşleri yer alır.

GEO ve yapılandırılmış veri çalışması, doğrulanmış firma bilgileri ve onaylı çok dilli içerik hazır olduğunda yapılacaktır. Lighthouse 90+ performans hedefi, yayın öncesi ölçümler için geçerlidir.

Onaylı ürün, haber, doküman ve iletişim verileri `src/components/interior/approved-content.ts` üzerinden eklenir. İletişim ve iş ortaklığı formları tarayıcıda taslak önizlemesi sunar. Dört adımlı teklif taslağı `sessionStorage` ile aynı sekmede tutulur. Sunucuya veri iletimi ve e-posta zinciri V1.5 kapsamındadır.

## Görsel ve etkileşim kaynakları

- Zephyr’deki serif ve sans serif vurgu karşıtlığı ana başlığa, Umbral’daki kamera yaklaşması ve tipografik duraklar fotoğraf sahnelerine, Selene’deki katmanlı parallax ve kaydırma kontrollü akış dünya ve lojistik sahnelerine uyarlandı. [Zephyr](https://www.scrolltide.co/templates/zephyr) · [Umbral](https://www.scrolltide.co/templates/umbral) · [Selene](https://www.scrolltide.co/templates/selene)
- Dokuz sahne görseli `07_EXPORT/web-assets` altından alınan 1670–1672 × 941–942 piksel PNG kaynaklardan üretildi. `Hero Cargo Ship.png`, gemi görselinin kaynak adıdır. Tam boy WebP ve AVIF kopyaları ile gemi görselinin 930 piksel mobil seçenekleri hazırlandı. `01_LOGO` boş olduğu için ortak gezinmede firma adı metin olarak gösterilir. Sahne görselleri konsept görselleridir.
- Dünya dokularında NASA Earth Observatory’nin Blue Marble Next Generation gündüz görüntüsü ve Black Marble 2016 gece görüntüsü kullanılır. Altın yaylar temsili rotalardır. [Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/) · [Black Marble](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
- Küredeki bağımsız bulut katmanı NASA Goddard Space Flight Center, Reto Stöckli ve Robert Simmon’un Blue Marble bulut dokusunu kullanır. [NASA Blue Marble](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/)
- Dünya küresinin WebGL modülü sahneye yaklaşınca yüklenir. WebGL2 kullanılamazsa kaynak dünya görseli gösterilir. Lojistik sahneleri geniş ekranda sabitlenir ve kaydırmayla yatay ilerler. Küçük ekranda ve azaltılmış hareket tercihinde sayfa doğal dikey akışı kullanır.
- Azaltılmış hareket tercihinde fareye bağlı hareket ve kaydırmalı sahne örtüşmesi devre dışıdır. Orijinal logo sağlanana kadar ortak gezinmede firma adı ve tarayıcı sekmesinde geçici bir K simgesi kullanılır.
