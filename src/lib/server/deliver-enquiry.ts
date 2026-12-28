import 'server-only';
import nodemailer from 'nodemailer';
import { companyNames } from '@/data/company';
import { products } from '@/data/portfolio';
import { local } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { formFields, formLabels, isEmail, normalizePhone, partnerTypes, requestTypes, type FormKind, type Values } from '../form-data';

const subjects = {
  quote: ['Web sitesi teklif talebi', 'Website quote request'],
  contact: ['Web sitesi iletişim talebi', 'Website contact enquiry'],
  partnership: ['Web sitesi iş ortaklığı başvurusu', 'Website partnership application'],
} as const;

export async function deliverEnquiry(kind: FormKind, locale: Locale, values: Values): Promise<'test' | 'sent' | 'failed'> {
  if (process.env.FORM_DELIVERY !== 'live') return 'test';

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, SMTP_TO, SMTP_TLS } = process.env;
  const host = SMTP_HOST?.trim();
  const user = SMTP_USER?.trim();
  const from = SMTP_FROM?.trim();
  const to = SMTP_TO?.trim();
  const port = Number(SMTP_PORT);
  if (!host || !user || !SMTP_PASSWORD || !from || !to || !isEmail(from) || !isEmail(to) ||
    !Number.isInteger(port) || port < 1 || port > 65535 || (SMTP_TLS !== 'implicit' && SMTP_TLS !== 'starttls')) return 'failed';

  const transport = nodemailer.createTransport({
    host, port, secure: SMTP_TLS === 'implicit', requireTLS: SMTP_TLS === 'starttls',
    auth: { user, pass: SMTP_PASSWORD },
    connectionTimeout: 6000, greetingTimeout: 4000, socketTimeout: 10000,
    disableFileAccess: true, disableUrlAccess: true,
  });

  const lines = formFields(kind, values).flatMap((field) => {
    const raw = values[field];
    if (!raw) return [];
    let value = raw;
    if (field === 'phone') value = normalizePhone(raw);
    if (field === 'requestType') value = local(locale, requestTypes[raw as keyof typeof requestTypes]);
    if (field === 'category') value = local(locale, partnerTypes[raw as keyof typeof partnerTypes]);
    if (field === 'productId') {
      const product = products.find(({ id }) => id === raw);
      if (product) value = local(locale, product.name);
    }
    return [local(locale, formLabels[field]) + ': ' + value];
  });

  try {
    const result = await transport.sendMail({
      from: { name: local(locale, companyNames), address: from },
      to,
      replyTo: values.email,
      subject: local(locale, subjects[kind]),
      text: lines.join('\n\n'),
    });
    return Array.isArray(result.accepted) && result.accepted.length > 0 ? 'sent' : 'failed';
  } catch {
    return 'failed';
  } finally {
    transport.close();
  }
}
