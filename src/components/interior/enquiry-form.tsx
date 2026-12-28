'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/icons';
import { local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';

export function EnquiryForm({ locale, kind }: { locale: Locale; kind: 'contact' | 'partnership' }) {
  const t = (copy: Translation) => local(locale, copy);
  const [preview, setPreview] = useState(false);
  const [request, setRequest] = useState('');
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreview(true);
  }

  return (
    <form className="inner-form" onSubmit={prepare} onChange={() => setPreview(false)}>
      {kind === 'partnership' && <fieldset>
        <legend>{t(['İş birliği türü', 'Partnership type'])}</legend>
        <label>{t(['Başvuru alanı', 'Application area'])}
          <select required defaultValue="">
            <option value="" disabled>{t(['Seçiniz', 'Choose an option'])}</option>
            <option value="supplier">{t(['Tedarikçi', 'Supplier'])}</option>
            <option value="distributor">{t(['Distribütör', 'Distributor'])}</option>
            <option value="trade">{t(['Ticari iş ortaklığı', 'Commercial partnership'])}</option>
          </select>
        </label>
      </fieldset>}
      <div className="form-row">
        <label>{t(['Ad ve soyad', 'Full name'])}<input autoComplete="name" required maxLength={100} /></label>
        <label>{t(['Firma', 'Company'])}<input autoComplete="organization" required={kind === 'partnership'} maxLength={120} /></label>
      </div>
      <label>{t(['Kurumsal e-posta', 'Work email'])}<input type="email" autoComplete="email" required maxLength={180} /></label>
      <label>{t(['Mesajınız', 'Your message'])}
        <textarea required maxLength={1600} rows={5} value={request} onChange={(event) => setRequest(event.target.value)} />
      </label>
      <p className="form-note">{t(['Bu arayüz bir taslak önizlemesi oluşturur. Gönderim bu sürümde kapalıdır.', 'This form creates a draft preview. Submission is disabled in this version.'])}</p>
      <button type="submit" className="outline-link outline-link--gold">{t(['Taslağı önizleyin', 'Preview draft'])}<Icon name="arrow" /></button>
      {preview && <div className="form-preview" role="status">
        <strong>{t(['Taslak önizlemesi', 'Draft preview'])}</strong>
        <p>{request}</p>
      </div>}
    </form>
  );
}
