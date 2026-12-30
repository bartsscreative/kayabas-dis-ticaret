import type { Translation } from '@/i18n/interior';
import type { PageId } from '@/i18n/routes';

export type CompanyContact = {
  address?: Translation;
  phone?: string;
  email?: string;
  mapEmbed?: `https://${string}`;
  mapLink?: `https://${string}`;
};
export type SocialLink = { name: string; href: `https://${string}` };
export type CompanyService = {
  id: string;
  page: Extract<PageId, 'trade' | 'logistics'>;
  name: Translation;
  description: Translation;
};

export const company = {
  brand: 'Kayabaş Makina',
  division: ['Dış Ticaret', 'Foreign Trade'] satisfies Translation,
  description: [
    'Kayabaş Makina Dış Ticaret, uluslararası ürün ticareti, stratejik tedarik ve ticari iş ortaklıklarına odaklanır.',
    'Kayabaş Makina Foreign Trade focuses on international product trade, strategic sourcing and business partnerships.',
  ] satisfies Translation,
  contact: {} as Readonly<CompanyContact>,
  social: [] as readonly SocialLink[],
  services: [] as readonly CompanyService[],
};

export const companyNames: Translation = [
  company.brand + ' ' + company.division[0],
  company.brand + ' ' + company.division[1],
];
