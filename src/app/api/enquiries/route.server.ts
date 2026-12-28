import type { NextRequest } from 'next/server';
import { products } from '@/data/portfolio';
import { isLocale } from '@/i18n/locales';
import { cleanValues, validateForm, type FormKind } from '@/lib/form-data';
import { deliverEnquiry } from '@/lib/server/deliver-enquiry';

export const runtime = 'nodejs';
const maxBytes = 16 * 1024;
const rateWindow = 15 * 60 * 1000;
const requestCounts = new Map<string, number>();
let resetAt = 0;
let count = 0;

function respond(status: string, code: number, errors?: ReturnType<typeof validateForm>) {
  return Response.json({ status, ...(errors && { errors }) }, {
    status: code,
    headers: { 'Cache-Control': 'no-store', ...(code === 429 && { 'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)) }) },
  });
}

function withinLimit(email: string) {
  const now = Date.now();
  if (now >= resetAt) {
    resetAt = now + rateWindow;
    count = 0;
    requestCounts.clear();
  }
  const key = email.toLowerCase();
  const requests = requestCounts.get(key) ?? 0;
  if (requests >= 5 || count >= 100) return false;
  requestCounts.set(key, requests + 1);
  count += 1;
  return true;
}

async function readBody(request: NextRequest): Promise<unknown> {
  const stream = request.body?.getReader();
  if (!stream) return null;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let json = '';
  try {
    for (;;) {
      const chunk = await stream.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maxBytes) {
        await stream.cancel();
        throw new RangeError();
      }
      json += decoder.decode(chunk.value, { stream: true });
    }
    return JSON.parse(json + decoder.decode());
  } finally {
    stream.releaseLock();
  }
}

export async function POST(request: NextRequest) {
  // Next's internal URL can use a different hostname from the public request.
  const host = request.headers.get('host');
  const expectedOrigin = process.env.FORM_ORIGIN?.trim() || (host ? `${request.nextUrl.protocol}//${host}` : '');
  if (request.headers.get('origin') !== expectedOrigin) return respond('failed', 403);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) return respond('failed', 415);
  if (Number(request.headers.get('content-length')) > maxBytes) return respond('failed', 413);

  let body: unknown;
  try { body = await readBody(request); } catch (error) { return respond('failed', error instanceof RangeError ? 413 : 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return respond('failed', 400);
  const { kind, locale, website, values: input } = body as Record<string, unknown>;
  if (website !== '') return respond('failed', 400);
  if ((kind !== 'quote' && kind !== 'contact' && kind !== 'partnership') ||
    typeof locale !== 'string' || !isLocale(locale)) return respond('failed', 400);

  const values = cleanValues(kind as FormKind, input);
  const errors = validateForm(kind, values, products.map(({ id }) => id));
  if (Object.keys(errors).length) return respond('invalid', 422, errors);
  if (!values.email || !withinLimit(values.email)) return respond('rate-limited', 429);
  const status = await deliverEnquiry(kind, locale, values);
  return respond(status, status === 'failed' ? 503 : 200);
}
