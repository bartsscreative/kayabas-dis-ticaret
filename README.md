# Kayabaş Makina Dış Ticaret

Bağımsız kurumsal B2B web sitesi projesi. V1.0, teknik altyapıyı ve iki dilde 11 sayfa iskeletini kapsar.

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
pnpm start
```

## Klasör yapısı

| Yol | Sorumluluk |
| --- | --- |
| `src/app/[locale]/[[...slug]]/` | Next.js App Router sayfa giriş noktası ve statik adres üretimi |
| `src/app/[locale]/layout.tsx` | Dile göre belge yerleşimi ve HTML `lang` değeri |
| `src/app/robots.ts`, `src/app/sitemap.ts` | Tarama kuralları ve çok dilli site haritası |
| `src/i18n/` | Dil ayarları, yerelleştirilmiş adresler ve tip kontrollü metinler |
| `src/components/` | Ortak sayfa iskeleti, menü, dil seçici ve bağlantılar |
| `src/config/`, `src/lib/seo.ts` | Site adresi, dizine ekleme ayarı ve sayfa metaverileri |
| `next.config.ts`, `postcss.config.mjs` | AVIF ve WebP desteği, kök yönlendirmesi ve Tailwind CSS |

Sayfa kimlikleri ve iki dildeki adresler `src/i18n/routes.ts` dosyasında tanımlanır. Yeni bir dil eklerken `locales.ts`, `routes.ts` ve `messages.ts` dosyalarını güncelleyin. Dil seçici, sayfa kimliğini kullanarak aynı içeriğin diğer dildeki adresini açar. `SiteLink` bileşenine site içi adresleri kökten başlayan yollarla, site dışı adresleri mutlak HTTP(S) URL’leriyle verin. Site içi bağlantılar aynı sekmede, site dışı bağlantılar yeni sekmede açılır.

## SEO ve yayın ayarları

`.env.example`, yerel yapılandırma için `.env.local` dosyasına kopyalanabilir. `SITE_URL` doğrulanmış HTTPS ana adresidir. Derlemede bu adres sağlandığında `canonical` ve `hreflang` bağlantıları üretilir. `SITE_INDEXABLE=true` yalnızca yayın onayının ardından doğrulanmış `SITE_URL` ile birlikte kullanılır. Varsayılan derleme taramayı ve dizine eklemeyi kapatır. Dizine ekleme açıldığında site haritasında 22 yerelleştirilmiş adres ve dil eşleri yer alır.

GEO ve yapılandırılmış veri çalışması, doğrulanmış firma bilgileri ve onaylı çok dilli içerik hazır olduğunda yapılacaktır. İletişim ve teklif talebi sayfaları bu sürümde iskelet olarak yer alır. GSAP, ScrollTrigger, Lenis ve Three.js bağımlılıkları sonraki aşamaya hazırdır. Tasarım onayının ardından animasyon ve 3D bileşenleri ihtiyaç duyulan sayfalarda yüklemek ve azaltılmış hareket tercihini desteklemek planlanır. Lighthouse 90+ hedefi, onaylı içerik ve görseller eklendiğinde ölçülecektir.
