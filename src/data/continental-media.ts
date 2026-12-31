import type { Locale } from '@/i18n/locales';

type Photo = { file: string; alt: Record<Locale, string> };

export const continentalMedia = {
  hero: { file: '01_Hero_Architecture.jpg', alt: { tr: 'Modern bir binanın cam ve beton cephesi', en: 'Glass and concrete facade of a modern building' } },
  commerce: { file: '02_Global_Commerce.jpg', alt: { tr: 'Masa başında ticari belgeleri inceleyen kişiler', en: 'People reviewing business documents at a table' } },
  industrial: { file: '03_Industrial_Products.jpg', alt: { tr: 'Bir CNC freze tezgâhının metal işleme ucu', en: 'A CNC milling tool machining metal' } },
  metal: { file: '04_Metal_Materials.jpg', alt: { tr: 'Metal bir kasa içinde çelik çubuklar', en: 'Steel bars in a metal bin' } },
  agriculture: { file: '05_Agricultural_Products.jpg', alt: { tr: 'Bir avuç hasat edilmiş buğday', en: 'A handful of harvested wheat grains' } },
  textiles: { file: '06_Textile_Products.jpg', alt: { tr: 'Nötr tonlarda kumaş ruloları', en: 'Rolls of fabric in neutral colours' } },
  raw: { file: '07_Raw_Materials.jpg', alt: { tr: 'Dalında açılmış pamuk kozası', en: 'An open cotton boll on a branch' } },
  construction: { file: '08_Construction_Materials.jpg', alt: { tr: 'Bir kişinin raftan aldığı ahşap malzeme numunesi', en: 'A person selecting a wood sample from a shelf' } },
  sourcing: { file: '09_Strategic_Sourcing.jpg', alt: { tr: 'Çelik ruloları inceleyen iki endüstri çalışanı', en: 'Two industrial workers inspecting steel coils' } },
  quality: { file: '10_Quality_Control.jpg', alt: { tr: 'Dijital kumpasla ölçülen çelik profil', en: 'A steel beam being measured with a digital caliper' } },
  partnership: { file: '11_Business_Partnership.jpg', alt: { tr: 'Toplantı masasında görüşen kişiler', en: 'People in discussion around a conference table' } },
  operations: { file: '12_Trade_Operations.jpg', alt: { tr: 'Bir depo koridorunda yürüyen çalışanlar', en: 'Workers walking along a warehouse aisle' } },
  contact: { file: '13_Contact_Architecture.jpg', alt: { tr: 'Cam bölmeli modern ofis koridoru', en: 'Modern office hallway with glass partitions' } },
} satisfies Record<string, Photo>;

export type ContinentalImageId = keyof typeof continentalMedia;
type Crop = 'desktop' | 'mobile' | 'portrait' | 'wide';
type Format = 'avif' | 'webp';

export const continentalWidths = { desktop: [640, 1280], mobile: [480, 832] } as const;

export function continentalPhotoPath(image: ContinentalImageId, crop: Crop, width: number, format: Format): `/${string}` {
  const stem = continentalMedia[image].file.slice(0, -4).toLowerCase().replaceAll('_', '-');
  return `/media/continental/${stem}-${crop}-${width}.${format}`;
}

export const previewCategories = ['industrial', 'metal', 'agriculture', 'textiles', 'raw', 'construction'] as const;

export const portfolioLabels = {
  industrial: { tr: 'Endüstriyel ürünler', en: 'Industrial products' },
  metal: { tr: 'Metal ürünleri', en: 'Metal products' },
  agriculture: { tr: 'Tarım ürünleri', en: 'Agricultural products' },
  textiles: { tr: 'Tekstil ürünleri', en: 'Textile products' },
  raw: { tr: 'Hammaddeler', en: 'Raw materials' },
  construction: { tr: 'Yapı malzemeleri', en: 'Construction materials' },
} satisfies Record<typeof previewCategories[number], Record<Locale, string>>;
