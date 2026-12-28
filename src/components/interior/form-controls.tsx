'use client';

import { useId, type ReactNode } from 'react';
import { staticDemo } from '@/config/public-path';
import { local, type Translation } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { formErrorMessages, formLabels, type FieldErrors } from '@/lib/form-data';
import type { Submission } from '@/lib/submit-enquiry';

type FieldName = keyof typeof formLabels;

export function Field({ locale, field, errors, label, control }: {
  locale: Locale; field: FieldName; errors: FieldErrors; label?: Translation;
  control: (props: { id: string; 'aria-labelledby': string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) => ReactNode;
}) {
  const id = useId();
  const error = errors[field];
  const labelId = id + '-label';
  const errorId = error ? id + '-hint' : undefined;
  return (
    <label htmlFor={id}>
      <span id={labelId}>{local(locale, label ?? formLabels[field])}</span>
      {control({ id, 'aria-labelledby': labelId, 'aria-invalid': error ? true : undefined, 'aria-describedby': errorId })}
      {error && <span className="form-note" id={errorId}>{local(locale, formErrorMessages[error])}</span>}
    </label>
  );
}

export function Honeypot({ onChange }: { onChange: (value: string) => void }) {
  return <div aria-hidden="true" hidden><input type="text" tabIndex={-1} autoComplete="off" onChange={(event) => onChange(event.currentTarget.value)} /></div>;
}

export function FormMode({ locale }: { locale: Locale }) {
  return <p className="form-note">{local(locale, staticDemo
    ? ['Statik demo · Test modu. Bu sayfa verileri sunucuya iletmez veya e-posta göndermez.', 'Static demo · Test mode. This page does not send data to a server or send email.']
    : ['E-posta gönderimi sunucu ayarına bağlıdır. Test modu sonucu ayrıca gösterilir.', 'Email delivery depends on server configuration. Test-mode results are identified separately.'])}</p>;
}

const outcomes: Readonly<Record<Submission['status'], Translation>> = {
  test: ['Test modu. Bilgiler doğrulandı. E-posta gönderilmedi.', 'Test mode. The details passed validation. No email was sent.'],
  sent: ['Talep e-posta sunucusuna iletildi.', 'The request was accepted by the mail server.'],
  failed: ['Talep gönderilemedi. Bilgileriniz formda saklı. Daha sonra yeniden deneyebilirsiniz.', 'The request could not be sent. Your details are still in the form. You can try again later.'],
  'rate-limited': ['Kısa sürede çok fazla deneme yapıldı. Lütfen bir süre sonra tekrar deneyin.', 'Too many attempts in a short period. Please try again later.'],
  invalid: ['İşaretli alanları kontrol edin.', 'Check the marked fields.'],
};

export function FormResult({ locale, result }: { locale: Locale; result: Submission | null }) {
  if (!result) return null;
  const error = result.status !== 'sent' && result.status !== 'test';
  return <div className="form-preview" role={error ? 'alert' : 'status'}>{local(locale, outcomes[result.status])}</div>;
}
