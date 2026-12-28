import type { Locale } from '@/i18n/locales';
import type { PageId } from '@/i18n/routes';
import { approvedProducts } from './approved-content';
import { CompanyPage, SectorsPage, TradePage } from './editorial-pages';
import { ContactPage, PartnershipPage } from './enquiry-pages';
import { LogisticsPage, NetworkPage } from './experience-pages';
import { InteriorMotion } from './interior-motion';
import { MediaPage, ProductsPage } from './library-pages';
import { QuoteWizard } from './quote-wizard';
import './interior.css';

type InnerPage = Exclude<PageId, 'home'>;
const pages = {
  company: CompanyPage,
  sectors: SectorsPage,
  products: ProductsPage,
  trade: TradePage,
  network: NetworkPage,
  logistics: LogisticsPage,
  partnership: PartnershipPage,
  media: MediaPage,
  contact: ContactPage,
  quote: ({ locale }: { locale: Locale }) => <QuoteWizard locale={locale} products={approvedProducts} />,
} satisfies Record<InnerPage, (props: { locale: Locale }) => React.ReactNode>;

export function InteriorPage({ locale, page }: { locale: Locale; page: InnerPage }) {
  const Content = pages[page];
  return (
    <main id="content" tabIndex={-1} className={'interior inner--' + page}>
      <Content locale={locale} />
      {page !== 'quote' && <InteriorMotion />}
    </main>
  );
}
