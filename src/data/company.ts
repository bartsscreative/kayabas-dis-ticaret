import type { Translation } from '@/i18n/interior';

export type CompanyContact = {
  address?: Translation;
  phone?: string;
  email?: string;
  mapEmbed?: `https://${string}`;
  mapLink?: `https://${string}`;
};
export type SocialLink = { name: string; href: `https://${string}` };

export const company = {
  brand: 'Kayabaş Makina',
  division: ['Dış Ticaret', 'Foreign Trade'] satisfies Translation,
  contact: {} as Readonly<CompanyContact>,
  social: [] as readonly SocialLink[],
};

export const companyNames: Translation = [
  company.brand + ' ' + company.division[0],
  company.brand + ' ' + company.division[1],
];
