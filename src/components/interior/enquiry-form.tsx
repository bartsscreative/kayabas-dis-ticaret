'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/icons';
import { local } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { cleanValues, fieldLength, partnerDetailFields, partnerTypes, validateForm, type FieldErrors, type Values } from '@/lib/form-data';
import { submitEnquiry, type Submission } from '@/lib/submit-enquiry';
import { Field, FormMode, FormResult, Honeypot } from './form-controls';

export function EnquiryForm({ locale, kind }: { locale: Locale; kind: 'contact' | 'partnership' }) {
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<Submission | null>(null);
  const [website, setWebsite] = useState('');
  const [pending, setPending] = useState(false);
  const partnership = kind === 'partnership';

  function update(field: keyof Values, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => field === 'category' ? {} : { ...previous, [field]: undefined });
    setResult(null);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || result?.status === 'sent') return;
    const cleaned = cleanValues(kind, values);
    const invalid = validateForm(kind, cleaned, []);
    setErrors(invalid);
    if (Object.keys(invalid).length) { setResult({ status: 'invalid', errors: invalid }); return; }
    setPending(true);
    const delivery = await submitEnquiry(kind, locale, cleaned, website);
    setPending(false);
    setResult(delivery);
    if (delivery.status === 'invalid') setErrors(delivery.errors);
  }

  function input(field: keyof Values, type = 'text', autoComplete?: string) {
    return <Field locale={locale} field={field} errors={errors} control={(props) => (
      <input {...props} type={type} autoComplete={autoComplete} maxLength={fieldLength(field)} disabled={pending}
        placeholder={field === 'phone' ? '+90 555 555 55 55' : undefined}
        value={values[field] ?? ''} onChange={(event) => update(field, event.target.value)} />
    )} />;
  }

  return (
    <form className="inner-form" noValidate onSubmit={send} aria-busy={pending}>
      <Honeypot onChange={setWebsite} />
      {partnership && <fieldset>
        <legend>{local(locale, ['İş birliği türü', 'Partnership type'])}</legend>
        <Field locale={locale} field="category" errors={errors} control={(props) => (
          <select {...props} value={values.category ?? ''} disabled={pending} onChange={(event) => update('category', event.target.value)}>
            <option value="">{local(locale, ['Seçiniz', 'Choose an option'])}</option>
            {Object.entries(partnerTypes).map(([id, label]) => <option key={id} value={id}>{local(locale, label)}</option>)}
          </select>
        )} />
      </fieldset>}
      <div className="form-row">
        {input('person', 'text', 'name')}
        {input('company', 'text', 'organization')}
      </div>
      <div className="form-row">
        {input('email', 'email', 'email')}
        {input('phone', 'tel', 'tel')}
      </div>
      {partnership && input('country', 'text', 'country-name')}
      {partnership && partnerDetailFields(values.category ?? '').map((field) => <div key={field}>{input(field)}</div>)}
      <Field locale={locale} field="notes" label={['Mesajınız', 'Your message']} errors={errors} control={(props) => (
        <textarea {...props} disabled={pending} rows={5} maxLength={fieldLength('notes')} value={values.notes ?? ''} onChange={(event) => update('notes', event.target.value)} />
      )} />
      <FormMode locale={locale} />
      <button type="submit" disabled={pending || result?.status === 'sent'} className="outline-link outline-link--accent">
        {local(locale, pending ? ['İşleniyor…', 'Processing…'] : partnership ? ['Başvuruyu gönderin', 'Submit application'] : ['Mesajı gönderin', 'Send message'])}<Icon name="arrow" />
      </button>
      <FormResult locale={locale} result={result} />
    </form>
  );
}
