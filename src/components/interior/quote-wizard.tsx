'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/icons';
import { staticDemo } from '@/config/public-path';
import { companyNames } from '@/data/company';
import type { Product } from '@/data/portfolio';
import { headings, local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { cleanValues, fieldLength, formLabels, normalizePhone, prefillQuoteProduct, quoteFields, requestTypes, validateForm, type FieldErrors, type Values } from '@/lib/form-data';
import { submitEnquiry, type Submission } from '@/lib/submit-enquiry';
import { Field, FormMode, FormResult, Honeypot } from './form-controls';

const draftKey = 'kayabas:quote-draft:2';
const labels = [
  ['Firma ve yetkili', 'Company and contact'],
  ['Ürün veya hizmet', 'Product or service'],
  ['Ticari detaylar', 'Commercial details'],
  ['Talep özeti', 'Request summary'],
] as const;

function readDraft(products: readonly Product[]): { draft: Values; step: number } {
  try {
    const current = sessionStorage.getItem(draftKey);
    const saved = JSON.parse(current ?? sessionStorage.getItem('kayabas:quote-draft:1') ?? 'null');
    if (!saved?.draft || typeof saved.draft !== 'object') return { draft: {}, step: 0 };
    const old = saved.draft;
    const draft = cleanValues('quote', current ? old : {
      ...old, deliveryCountry: old.market, productId: old.product,
      requestType: old.service === 'industrial' ? 'sourcing' : old.service === 'logistics' ? 'logistics' : '',
    });
    if (!products.some(({ id }) => id === draft.productId)) delete draft.productId;
    const step = Number.isInteger(saved.step) ? Math.max(0, Math.min(3, saved.step)) : 0;
    return { draft, step };
  } catch { return { draft: {}, step: 0 }; }
}

function persist(draft: Values, step: number) {
  try { sessionStorage.setItem(draftKey, JSON.stringify({ draft, step })); } catch {}
}

export function QuoteWizard({ locale, products }: { locale: Locale; products: readonly Product[] }) {
  const t = (copy: Translation) => local(locale, copy);
  const [draft, setDraft] = useState<Values>({});
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [website, setWebsite] = useState('');
  const [result, setResult] = useState<Submission | null>(null);
  const [pending, setPending] = useState(false);
  const [exportNote, setExportNote] = useState('');
  const [exporting, setExporting] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const ids = products.map(({ id }) => id);

  useEffect(() => {
    const productId = new URLSearchParams(window.location.search).get('product');
    const productIds = products.map(({ id }) => id);
    const saved = prefillQuoteProduct(readDraft(products), productId, productIds);
    const incomplete = quoteFields.findIndex((fields) => Object.keys(validateForm('quote', saved.draft, productIds, fields)).length);
    if (incomplete >= 0) saved.step = Math.min(saved.step, incomplete);
    setDraft(saved.draft);
    setStep(saved.step);
    persist(saved.draft, saved.step);
    setLoaded(true);
  }, [products]);

  function update(field: keyof Values, value: string) {
    const next = { ...draft, [field]: value };
    setDraft(next);
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setExportNote('');
    setResult(null);
    persist(next, step);
  }

  function move(target: number) {
    setStep(target);
    setErrors({});
    persist(draft, target);
    requestAnimationFrame(() => stepHeading.current?.focus({ preventScroll: true }));
  }

  async function proceed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!loaded || pending || (step === 3 && result?.status === 'sent')) return;
    const cleaned = cleanValues('quote', draft);
    const invalid = validateForm('quote', cleaned, ids, quoteFields[step]);
    setErrors(invalid);
    if (Object.keys(invalid).length) return;
    if (step < 3) { move(step + 1); return; }
    setPending(true);
    const response = await submitEnquiry('quote', locale, cleaned, website);
    setPending(false);
    setResult(response);
    if (response.status === 'invalid') {
      const target = quoteFields.findIndex((fields) => fields.some((field) => response.errors[field]));
      if (target >= 0) { move(target); setErrors(response.errors); }
    }
  }

  const product = products.find(({ id }) => id === draft.productId);
  const service = Object.entries(requestTypes).find(([id]) => id === draft.requestType)?.[1];
  const rows: [string, string][] = [];
  for (const field of quoteFields.flat()) {
    if (field === 'productName' && product) continue;
    const value = draft[field]?.trim();
    if (!value) continue;
    const details = field === 'productId' && product ? t(product.name) :
      field === 'requestType' && service ? t(service) : field === 'phone' ? normalizePhone(value) : value;
    rows.push([t(formLabels[field]), details]);
  }
  const summaryTitle = t(['Teklif talebi özeti', 'Quote request summary']);
  const summaryStatus = result?.status === 'sent'
    ? t(['E-posta sunucusuna iletildi.', 'Accepted by the mail server.'])
    : t(['Talep taslağı. Bu belge bir ticari teklif değildir.', 'Request draft. This document is not a commercial offer.']);

  async function copySummary() {
    const text = [t(companyNames), summaryTitle, summaryStatus, '', ...rows.map(([label,value]) => label + ': ' + value)].join('\n');
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
      else {
        const previous = document.activeElement;
        const selection = document.createElement('textarea');
        selection.value = text;
        selection.readOnly = true;
        selection.style.position = 'fixed';
        selection.style.inset = '0 auto auto -9999px';
        document.body.append(selection);
        try {
          selection.select();
          if (!document.execCommand('copy')) throw new Error('Clipboard access is unavailable.');
        } finally {
          selection.remove();
          if (previous instanceof HTMLElement) previous.focus();
        }
      }
      setExportNote(t(['Özet panoya kopyalandı.', 'Summary copied to the clipboard.']));
    } catch {
      setExportNote(t(['Pano erişimi kullanılamıyor. Özeti ekrandan seçip kopyalayabilirsiniz.', 'Clipboard access is unavailable. You can select and copy the summary on screen.']));
    }
  }

  async function downloadPdf() {
    setExporting(true);
    try {
      const { createQuotePdf } = await import('@/lib/quote-pdf');
      const pdf = await createQuotePdf(t(companyNames), summaryTitle, summaryStatus, rows);
      const blob = new Blob([Uint8Array.from(pdf)], { type: 'application/pdf' });
      const href = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = href;
      link.download = locale === 'tr' ? 'kayabas-teklif-ozeti.pdf' : 'kayabas-quote-summary.pdf';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(href), 10000);
      setExportNote(t(['PDF hazırlandı.', 'The PDF was generated.']));
    } catch {
      setExportNote(t(['PDF hazırlanamadı. Özeti kopyalayabilirsiniz.', 'The PDF could not be generated. You can copy the summary instead.']));
    } finally { setExporting(false); }
  }

  function input(field: keyof Values, type = 'text', autoComplete?: string) {
    return <Field locale={locale} field={field} errors={errors} control={(props) => (
      <input {...props} type={type} autoComplete={autoComplete} maxLength={fieldLength(field)}
        placeholder={field === 'phone' ? '+90 555 555 55 55' : undefined}
        value={draft[field] ?? ''} onChange={(event) => update(field, event.target.value)} />
    )} />;
  }

  return (
    <div className="shell quote-layout">
      <div className="quote-intro">
        <p className="inner-eyebrow">{messages[locale].pages.quote}</p>
        <h1>{t(headings.quote)}</h1>
        <p className="inner-intro">{t(['Firma bilgilerinizi girin, talep türünü seçin ve ticari detayları ekleyin. Dördüncü adımda PDF özetini indirin.', 'Enter your company details, choose a request type and add your commercial requirements. Download the PDF summary in step four.'])}</p>
        <p className="quote-privacy">{t(['Taslağınız bu tarayıcı sekmesinde tutulur ve dil değişiminde korunur.', 'Your draft stays in this browser tab and is kept when changing languages.'])}</p>
        {staticDemo && <FormMode locale={locale} />}
      </div>
      <div className="quote-workbench">
        <ol className="quote-steps" aria-label={t(['Teklif adımları', 'Quote steps'])}>
          {labels.map((label, index) => <li key={label[0]} aria-current={index === step ? 'step' : undefined}><span aria-hidden="true">0{index+1}</span>{t(label)}</li>)}
        </ol>
        <progress className="quote-progress" max={4} value={step+1} aria-label={t(['Teklif taslağında ilerleme', 'Quote draft progress'])} />
        <h2 ref={stepHeading} tabIndex={-1}>{t(labels[step])}</h2>
        <form className="inner-form quote-form" noValidate onSubmit={proceed} aria-busy={!loaded || pending}>
          <Honeypot onChange={setWebsite} />
          {step === 0 && <>
            {input('company', 'text', 'organization')}
            {input('person', 'text', 'name')}
            {input('country', 'text', 'country-name')}
            <div className="form-row">
              {input('phone', 'tel', 'tel')}{input('email', 'email', 'email')}
            </div>
          </>}
          {step === 1 && <>
            <Field locale={locale} field="requestType" errors={errors} control={(props) => (
              <select {...props} value={draft.requestType ?? ''} onChange={(event) => update('requestType', event.target.value)}>
                <option value="">{t(['Seçiniz', 'Choose an option'])}</option>
                {Object.entries(requestTypes).map(([id,label]) => <option key={id} value={id}>{t(label)}</option>)}
              </select>
            )} />
            {products.length ? <Field locale={locale} field="productId" errors={errors} control={(props) => (
              <select {...props} value={draft.productId ?? ''} onChange={(event) => update('productId', event.target.value)}>
                <option value="">{t(['Seçiniz', 'Choose an option'])}</option>
                {products.map(({id,name}) => <option key={id} value={id}>{t(name)}</option>)}
              </select>
            )} /> : <p className="form-note">{t(['Katalog verileri onaylanana kadar ürün adını sonraki adımda yazabilirsiniz.', 'You can enter a product name on the next step while the catalogue awaits approval.'])}</p>}
          </>}
          {step === 2 && <>
            {!product && input('productName')}
            <div className="form-row">{input('quantity')}{input('deliveryCountry')}</div>
            {input('delivery', 'date')}
            <Field locale={locale} field="notes" errors={errors} control={(props) => (
              <textarea {...props} rows={6} maxLength={fieldLength('notes')} value={draft.notes ?? ''} onChange={(event) => update('notes', event.target.value)} />
            )} />
          </>}
          {step === 3 && <>
            <dl className="quote-summary">{rows.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <FormMode locale={locale} />
            <div className="inner-actions quote-actions">
              <button type="button" className="outline-link" disabled={exporting} onClick={() => void downloadPdf()}>{t(['PDF indir', 'Download PDF'])}<Icon name="down" /></button>
              <button type="button" className="outline-link" onClick={() => void copySummary()}>{t(['Özeti kopyala', 'Copy summary'])}</button>
            </div>
            {exportNote && <p className="form-note" role="status">{exportNote}</p>}
          </>}
          <div className="inner-actions quote-actions">
            {step > 0 && <button type="button" className="outline-link" disabled={pending} onClick={() => move(step-1)}><Icon name="left" />{t(['Geri', 'Back'])}</button>}
            <button type="submit" className="outline-link outline-link--accent" disabled={!loaded || pending || (step === 3 && result?.status === 'sent')}>
              {t(step === 3 ? pending ? ['İşleniyor…', 'Processing…'] : ['Talebi gönder', 'Submit request'] : step === 2 ? ['Özeti görün', 'Review summary'] : ['Devam', 'Continue'])}<Icon name="arrow" />
            </button>
          </div>
          <FormResult locale={locale} result={result} />
        </form>
      </div>
    </div>
  );
}
