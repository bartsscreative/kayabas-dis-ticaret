import { notFound } from 'next/navigation';
import { SitePage } from '@/components/site-page';
import { isLocale } from '@/i18n/locales';
import { findPage, pageIds, routes } from '@/i18n/routes';
import { pageMetadata } from '@/lib/seo';

type RouteParams = { locale: string; slug?: string[] };
type Props = { params: Promise<RouteParams> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocale(locale)) return [];
  return pageIds.map((page) => ({ slug: page === 'home' ? [] : [routes[page][locale]] }));
}

function resolvePage({ locale, slug = [] }: RouteParams) {
  if (!isLocale(locale) || slug.length > 1) notFound();
  const page = findPage(locale, slug[0] ?? '');
  if (!page) notFound();
  return { locale, page };
}

export async function generateMetadata({ params }: Props) {
  const { locale, page } = resolvePage(await params);
  return pageMetadata(locale, page);
}

export default async function LocalizedPage({ params }: Props) {
  const { locale, page } = resolvePage(await params);
  return <SitePage locale={locale} page={page} />;
}
