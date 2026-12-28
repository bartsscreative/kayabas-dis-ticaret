import { notFound } from 'next/navigation';
import { SitePage } from '@/components/site-page';
import { InteriorPage } from '@/components/interior/interior-page';
import { isLocale } from '@/i18n/locales';
import { findPage, pageIds, routes } from '@/i18n/routes';
import { pageMetadata } from '@/lib/seo';
import '@/components/home/experience-shared.css';

type RouteParams = { locale: string; slug: string };
type Props = { params: Promise<RouteParams> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocale(locale)) return [];
  return pageIds.filter((page) => page !== 'home').map((page) => ({ slug: routes[page][locale] }));
}

function resolvePage({ locale, slug }: RouteParams) {
  if (!isLocale(locale)) notFound();
  const page = findPage(locale, slug);
  if (!page || page === 'home') notFound();
  return { locale, page };
}

export async function generateMetadata({ params }: Props) {
  const { locale, page } = resolvePage(await params);
  return pageMetadata(locale, page);
}

export default async function LocalizedInterior({ params }: Props) {
  const { locale, page } = resolvePage(await params);
  return (
    <SitePage locale={locale} page={page}>
      <InteriorPage key={locale + page} locale={locale} page={page} />
    </SitePage>
  );
}
