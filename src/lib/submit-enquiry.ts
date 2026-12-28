import { publicPath, staticDemo } from '@/config/public-path';
import type { Locale } from '@/i18n/locales';
import type { FieldErrors, FormKind, Values } from './form-data';

export type Submission =
  | { status: 'sent' | 'test' | 'failed' | 'rate-limited' }
  | { status: 'invalid'; errors: FieldErrors };

export async function submitEnquiry(kind: FormKind, locale: Locale, values: Values, website: string): Promise<Submission> {
  if (staticDemo) return website ? { status: 'failed' } : { status: 'test' };
  try {
    const response = await fetch(publicPath('/api/enquiries'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, locale, values, website }),
      cache: 'no-store',
      signal: AbortSignal.timeout(25000),
    });
    const result = await response.json() as Submission;
    if (result.status === 'sent' || result.status === 'test') return response.ok ? result : { status: 'failed' };
    if (result.status === 'invalid' || result.status === 'rate-limited') return result;
  } catch {}
  return { status: 'failed' };
}
