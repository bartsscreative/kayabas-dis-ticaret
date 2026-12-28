'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/icons';
import { headings, local, services, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import type { Product } from './approved-content';

const draftKey = 'kayabas:quote-draft:1';
const empty = { company: '', person: '', email: '', market: '', service: '', product: '', quantity: '', delivery: '', notes: '' };
type Draft = typeof empty;
const labels = [
  ['Firma ve yetkili', 'Company and contact'],
  ['Ürün veya hizmet', 'Product or service'],
  ['Ticari detaylar', 'Commercial details'],
  ['Talep özeti', 'Request summary'],
] as const;

function readDraft(): { draft: Draft; step: number } {
  try {
    const stored = JSON.parse(sessionStorage.getItem(draftKey) ?? 'null');
    if (stored && typeof stored === 'object') {
      const draft = { ...empty };
      for (const field of Object.keys(empty) as (keyof Draft)[]) {
        if (typeof stored.draft?.[field] === 'string') draft[field] = stored.draft[field].slice(0, 1600);
      }
      return { draft, step: Number.isInteger(stored.step) && stored.step >= 0 && stored.step < labels.length ? stored.step : 0 };
    }
  } catch {}
  return { draft: { ...empty }, step: 0 };
}

export function QuoteWizard({ locale, products }: { locale: Locale; products: readonly Product[] }) {
  const t = (copy: Translation) => local(locale, copy);
  const [draft, setDraft] = useState<Draft>(empty);
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const saved = readDraft();
    const productId = new URLSearchParams(window.location.search).get('product');
    if (productId && products.some(({ id }) => id === productId)) {
      saved.draft.product = productId;
      saved.draft.service = '';
      saved.step = Math.min(1, saved.step);
      try { sessionStorage.setItem(draftKey, JSON.stringify(saved)); } catch {}
    }
    setDraft(saved.draft);
    setStep(saved.step);
    setLoaded(true);
  }, [products]);

  function save(next: Draft, target: number) {
    setDraft(next);
    setStep(target);
    try { sessionStorage.setItem(draftKey, JSON.stringify({ draft: next, step: target })); } catch {}
  }

  function update(field: keyof Draft, value: string) {
    const next = { ...draft, [field]: value };
    if (value && field === 'service') next.product = '';
    if (value && field === 'product') next.service = '';
    save(next, step);
  }

  function move(target: number) {
    save(draft, target);
    requestAnimationFrame(() => stepHeading.current?.focus({ preventScroll: true }));
  }

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loaded && step < labels.length - 1) move(step + 1);
  }

  const selected = products.find(({ id }) => id === draft.product)?.name ?? services.find(({ id }) => id === draft.service)?.label;
  const info: readonly [Translation, string][] = [
    [['Firma', 'Company'], draft.company], [['Yetkili', 'Contact person'], draft.person], [['E-posta', 'Email'], draft.email],
    [['Pazar / teslim ülkesi', 'Market / destination'], draft.market], [['Ürün veya hizmet', 'Product or service'], selected ? t(selected) : ''],
    [['Miktar', 'Quantity'], draft.quantity], [['Beklenen teslim tarihi', 'Requested delivery date'], draft.delivery],
    [['Talep detayları', 'Request details'], draft.notes],
  ];
  return (
    <div className="shell quote-layout">
      <div className="quote-intro">
        <p className="inner-eyebrow">{messages[locale].pages.quote}</p>
        <h1>{t(headings.quote)}</h1>
        <p className="inner-intro">{t(['Firma bilgilerinizi ve ticari ihtiyacınızı dört adımda bir teklif taslağına dönüştürün.', 'Build a quote draft in four steps by describing your company and commercial requirements.'])}</p>
        <p className="quote-privacy">{t(['Taslağınız bu tarayıcı sekmesinde tutulur ve dil değişiminde korunur.', 'Your draft stays in this browser tab and is kept when changing languages.'])}</p>
      </div>
      <div className="quote-workbench">
        <ol className="quote-steps" aria-label={t(['Teklif adımları', 'Quote steps'])}>
          {labels.map((label, index) => <li key={label[0]} aria-current={index === step ? 'step' : undefined}><span aria-hidden="true">0{index+1}</span>{t(label)}</li>)}
        </ol>
        <progress className="quote-progress" max={4} value={step+1} aria-label={t(['Teklif taslağında ilerleme', 'Quote draft progress'])} />
        <h2 ref={stepHeading} tabIndex={-1}>{t(labels[step])}</h2>
        <form className="inner-form quote-form" onSubmit={next}>
          {step === 0 && <>
            <label>{t(['Firma adı', 'Company name'])}<input autoComplete="organization" required pattern=".*\S.*" maxLength={120} value={draft.company} onChange={(event) => update('company',event.target.value)} /></label>
            <label>{t(['Yetkili adı ve soyadı', 'Contact name'])}<input autoComplete="name" required pattern=".*\S.*" maxLength={100} value={draft.person} onChange={(event) => update('person',event.target.value)} /></label>
            <label>{t(['Kurumsal e-posta', 'Work email'])}<input type="email" autoComplete="email" required maxLength={180} value={draft.email} onChange={(event) => update('email',event.target.value)} /></label>
            <label>{t(['Pazar / teslim ülkesi', 'Market / destination'])}<input autoComplete="country-name" maxLength={100} value={draft.market} onChange={(event) => update('market',event.target.value)} /></label>
          </>}
          {step === 1 && <>
            <label>{t(['Hizmet alanı', 'Service area'])}<select required={!draft.product} value={draft.service} onChange={(event) => update('service',event.target.value)}>
              <option value="">{t(['Seçiniz', 'Choose an option'])}</option>
              {services.map(({id,label}) => <option key={id} value={id}>{t(label)}</option>)}
            </select></label>
            {products.length ? <label>{t(['Katalog ürünü', 'Catalogue product'])}<select value={draft.product} onChange={(event) => update('product',event.target.value)} required={!draft.service}>
              <option value="">{t(['Seçiniz', 'Choose an option'])}</option>
              {products.map(({id,name}) => <option key={id} value={id}>{t(name)}</option>)}
            </select></label> : <p className="form-note">{t(['Onaylı katalog ürünleri yayımlandığında ürün seçimi burada açılacak. İhtiyacınızı bir hizmet alanı seçerek tarif edebilirsiniz.', 'Product selection will open here once approved catalogue entries are published. Choose a service area to describe your requirements.'])}</p>}
          </>}
          {step === 2 && <>
            <div className="form-row">
              <label>{t(['Miktar ve birim', 'Quantity and unit'])}<input maxLength={100} value={draft.quantity} onChange={(event) => update('quantity',event.target.value)} /></label>
              <label>{t(['Beklenen teslim tarihi', 'Requested delivery date'])}<input type="date" value={draft.delivery} onChange={(event) => update('delivery',event.target.value)} /></label>
            </div>
            <label>{t(['Talep detayları', 'Request details'])}<textarea required rows={6} maxLength={1600} value={draft.notes} onChange={(event) => {
              const input = event.currentTarget;
              const value = input.value;
              input.setCustomValidity(value && !value.trim() ? t(['Talep detaylarını yazın.', 'Enter the request details.']) : '');
              update('notes', value);
            }} /></label>
          </>}
          {step === 3 && <>
            <dl className="quote-summary">
              {info.filter(([,value]) => value).map(([label,value]) => <div key={label[0]}><dt>{t(label)}</dt><dd>{value}</dd></div>)}
            </dl>
            <p className="form-note">{t(['Teklif taslağınız hazır. Gönderim bu sürümde kapalıdır.', 'Your quote draft is ready. Submission is disabled in this version.'])}</p>
          </>}
          <div className="inner-actions quote-actions">
            {step > 0 && <button type="button" className="outline-link" onClick={() => move(step-1)}><Icon name="left" />{t(['Geri', 'Back'])}</button>}
            {step < 3 && <button type="submit" className="outline-link outline-link--gold" disabled={!loaded}>{step === 2 ? t(['Özeti görün', 'Review summary']) : t(['Devam', 'Continue'])}<Icon name="arrow" /></button>}
          </div>
        </form>
      </div>
    </div>
  );
}
