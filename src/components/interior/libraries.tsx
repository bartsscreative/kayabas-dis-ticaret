'use client';

import { useState } from 'react';
import { Icon } from '@/components/icons';
import { SiteLink } from '@/components/site-link';
import { publicPath } from '@/config/public-path';
import type { Product, ProductCategory } from '@/data/portfolio';
import type { Article, PublishedDocument, MediaCategory } from '@/data/publications';
import { local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { pagePath } from '@/i18n/routes';

const productCategories = [
  ['all', ['Tümü', 'All']],
  ['machinery', ['Makina', 'Machinery']],
  ['components', ['Parça ve bileşen', 'Parts and components']],
] as const;

const mediaCategories = [
  ['all', ['Tümü', 'All']],
  ['news', ['Haberler', 'News']],
  ['announcements', ['Duyurular', 'Announcements']],
] as const;

export function ProductLibrary({ locale, products }: { locale: Locale; products: readonly Product[] }) {
  const t = (copy: Translation) => local(locale, copy);
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const visible = products.filter((product) =>
    (category === 'all' || product.category === category) &&
    t(product.name).toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)),
  );
  return (
    <div className="catalog-workbench" id="katalog">
      <form className="catalog-filter" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="catalog-search">{t(['Katalogda ara', 'Search the catalogue'])}</label>
        <input id="catalog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        <fieldset>
          <legend>{t(['Kategoriler', 'Categories'])}</legend>
          {productCategories.map(([id, label]) => (
            <button type="button" className="category-choice" key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>
              {t(label)}
            </button>
          ))}
        </fieldset>
      </form>
      <div className="library-results">
        <p className="inner-eyebrow" aria-live="polite">{t(['Sonuç', 'Results'])} · {visible.length}</p>
        {visible.length === 0 ? (
          <div className="library-empty">
            <h2>{products.length ? t(['Eşleşen ürün bulunamadı.', 'No matching products.']) : t(['Katalog hazırlanıyor.', 'The catalogue is being prepared.'])}</h2>
            <p>{products.length ? t(['Başka bir kategori veya arama terimi deneyin.', 'Try a different category or search term.']) : t(['Onaylı ürünler ve teknik bilgiler yayımlandığında burada listelenecek. İhtiyacınızı teklif talebinde tarif edebilirsiniz.', 'Approved products and specifications will appear here when published. You can describe your requirements in a quote request.'])}</p>
            <SiteLink className="outline-link outline-link--accent" href={pagePath(locale, 'quote')}>{t(['Teklif talebi', 'Request a quote'])} <Icon name="arrow" /></SiteLink>
          </div>
        ) : (
          <div className="catalog-products">
            {visible.map((product) => <ProductDetail key={product.id} locale={locale} product={product} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductDetail({ locale, product }: { locale: Locale; product: Product }) {
  const t = (copy: Translation) => local(locale, copy);
  const link = `${pagePath(locale, 'quote')}?product=${encodeURIComponent(product.id)}` as const;
  return (
    <details className="product-detail" id={'product-' + product.id}>
      <summary>{t(product.name)} <Icon name="plus" /></summary>
      <p>{t(product.summary)}</p>
      {product.images?.map(({src, alt}) => (
        // Approved asset paths may also point to a company-managed asset host.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src.startsWith('/') ? publicPath(src as `/${string}`) : src} alt={t(alt)} loading="lazy" decoding="async" />
      ))}
      {product.specifications.length > 0 && <dl>{product.specifications.map(({label, value}) => <div key={label[0]}><dt>{t(label)}</dt><dd>{t(value)}</dd></div>)}</dl>}
      {product.catalogues && <DocumentLinks locale={locale} documents={product.catalogues} />}
      <SiteLink className="outline-link" href={link}>{t(['Bu ürün için teklif isteyin', 'Request a quote for this product'])}<Icon name="arrow" /></SiteLink>
    </details>
  );
}

export function MediaLibrary({ locale, articles, documents }: {
  locale: Locale;
  articles: readonly Article[];
  documents: readonly PublishedDocument[];
}) {
  const t = (copy: Translation) => local(locale, copy);
  const [category, setCategory] = useState<MediaCategory | 'all'>('all');
  const [selected, setSelected] = useState<Article | null>(null);
  const visible = articles.filter((article) => category === 'all' || article.category === category);
  return (
    <div className="media-library">
      <section aria-labelledby="media-news">
        <div className="media-topline">
          <h2 id="media-news">{t(['Haber ve duyurular', 'News and announcements'])}</h2>
          <div role="group" aria-label={t(['Haber kategorileri', 'News categories'])} className="media-filters">
            {mediaCategories.map(([id, label]) => <button type="button" key={id} className="category-choice" aria-pressed={category === id} onClick={() => { setCategory(id); setSelected(null); }}>{t(label)}</button>)}
          </div>
        </div>
        {selected ? <MediaArticle article={selected} locale={locale} onBack={() => setSelected(null)} /> : (
          <div className="media-grid" aria-live="polite">
            {visible.length === 0 ? <div className="media-empty"><p className="inner-eyebrow">{t(['Yayın akışı', 'Publication feed'])}</p><p>{t(['Bu kategoride yayımlanmış içerik bulunmuyor.', 'There are no published entries in this category.'])}</p></div> : (
              visible.map((article) => <article key={article.id} id={'article-' + article.id}>
                <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
                <h3>{t(article.title)}</h3><p>{t(article.excerpt)}</p>
                <button className="outline-link" type="button" onClick={() => setSelected(article)}>{t(['Haberi okuyun', 'Read the article'])}<Icon name="arrow" /></button>
              </article>)
            )}
          </div>
        )}
      </section>
      <section className="media-documents">
        <p className="inner-eyebrow">{t(['Kaynaklar', 'Resources'])}</p>
        <h2>{t(['Doküman ve kataloglar', 'Documents and catalogues'])}</h2>
        {documents.length ? <DocumentLinks locale={locale} documents={documents} />
          : <p>{t(['Onaylı doküman ve kataloglar yayımlandığında burada yer alacak.', 'Approved documents and catalogues will appear here when published.'])}</p>}
      </section>
    </div>
  );
}

function DocumentLinks({ locale, documents }: { locale: Locale; documents: readonly PublishedDocument[] }) {
  return <ul>{documents.map(({ href, title }) => (
    <li key={href}>{href.startsWith('/')
      ? <a href={publicPath(href as `/${string}`)} download>{local(locale, title)}</a>
      : <SiteLink href={href}>{local(locale, title)}</SiteLink>}
    </li>
  ))}</ul>;
}

function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}

function MediaArticle({ article, locale, onBack }: { article: Article; locale: Locale; onBack: () => void }) {
  const t = (copy: Translation) => local(locale, copy);
  return <article className="media-article" id={'article-' + article.id}>
    <button type="button" className="outline-link" onClick={onBack}><Icon name="left" />{t(['Yayın listesine dön', 'Back to publications'])}</button>
    <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
    <h3>{t(article.title)}</h3>
    {article.body.map((paragraph) => <p key={paragraph[0]}>{t(paragraph)}</p>)}
  </article>;
}
