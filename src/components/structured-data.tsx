import { siteUrl } from '@/config/site';
import { company, companyNames } from '@/data/company';
import { products } from '@/data/portfolio';
import { articles } from '@/data/publications';
import { local } from '@/i18n/interior';
import { locales, type Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { pagePath, type PageId } from '@/i18n/routes';
import { pageSearchCopy } from '@/i18n/seo';

export function StructuredData({ locale, page }: { locale: Locale; page: PageId }) {
  const organizationId = siteUrl ? new URL('/#organization', siteUrl).href : '_:organization';
  const websiteId = siteUrl ? new URL('/#website', siteUrl).href : '_:website';
  const canonical = siteUrl && new URL(pagePath(locale, page), siteUrl).href;
  const pageId = canonical ? canonical + '#page' : '_:page';
  const breadcrumb = canonical && siteUrl && page !== 'home' ? {
    '@type': 'BreadcrumbList',
    '@id': canonical + '#breadcrumb',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: messages[locale].pages.home, item: new URL(pagePath(locale, 'home'), siteUrl).href },
      { '@type': 'ListItem', position: 2, name: messages[locale].pages[page], item: canonical },
    ],
  } : undefined;
  const reference = (id: string) => ({ '@id': id });
  const entryAddress = (fragment: string) => canonical && canonical + '#' + fragment;
  const { contact } = company;
  const graph = [
    {
      '@type': 'Organization', '@id': organizationId,
      name: companyNames[0], alternateName: companyNames[1],
      description: local(locale, company.description),
      ...(siteUrl && { url: siteUrl.href }),
      ...(company.social.length > 0 && { sameAs: company.social.map(({ href }) => href) }),
      ...(contact.address && { address: local(locale, contact.address) }),
      ...(contact.phone && { telephone: contact.phone }),
      ...(contact.email && { email: contact.email }),
    },
    {
      '@type': 'WebSite', '@id': websiteId, name: companyNames[0], alternateName: companyNames[1],
      inLanguage: locales, publisher: reference(organizationId),
      ...(siteUrl && { url: siteUrl.href }),
    },
    {
      '@type': page === 'company' ? 'AboutPage' : page === 'contact' ? 'ContactPage' : 'WebPage',
      '@id': pageId, name: local(locale, pageSearchCopy[page].title),
      description: local(locale, pageSearchCopy[page].description),
      inLanguage: locale, isPartOf: reference(websiteId),
      ...(canonical && { url: canonical }),
      ...(page === 'company' || page === 'contact' ? { about: reference(organizationId) } : {}),
      ...(breadcrumb && { breadcrumb: reference(breadcrumb['@id']) }),
    },
    ...(breadcrumb ? [breadcrumb] : []),
    ...company.services.filter((service) => service.page === page).map((service) => ({
      '@type': 'Service', name: local(locale, service.name), description: local(locale, service.description),
      provider: reference(organizationId), url: entryAddress('service-' + service.id),
    })),
    ...(page === 'products' ? products.map((product) => ({
      '@type': 'Product', name: local(locale, product.name), description: local(locale, product.summary),
      url: entryAddress('product-' + product.id),
      ...(siteUrl && product.images?.length && { image: product.images.map(({ src }) => new URL(src, siteUrl).href) }),
    })) : []),
    ...(page === 'media' ? articles.map((article) => ({
      '@type': 'Article', headline: local(locale, article.title), description: local(locale, article.excerpt),
      datePublished: article.date, inLanguage: locale, publisher: reference(organizationId),
      url: entryAddress('article-' + article.id),
    })) : []),
  ];
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
