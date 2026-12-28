import { notFound } from 'next/navigation';
import { SitePage } from '@/components/site-page';
import { HomePage } from '@/components/home/home-page';
import { isLocale } from '@/i18n/locales';
import { pageMetadata } from '@/lib/seo';
import '@/components/home/experience-shared.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, 'home');
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SitePage locale={locale} page="home"><HomePage locale={locale} /></SitePage>;
}
