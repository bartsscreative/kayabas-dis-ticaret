import type { Translation } from '@/i18n/interior';

export const requestTypes = {
  import: ['İthalat', 'Import'],
  export: ['İhracat', 'Export'],
  sourcing: ['Ürün tedariki', 'Product sourcing'],
  logistics: ['Ticari operasyonlar', 'Trade operations'],
  partnership: ['İş ortaklığı', 'Partnership'],
} as const satisfies Record<string, Translation>;

export const partnerTypes = {
  supplier: ['Tedarikçi', 'Supplier'],
  distributor: ['Distribütör', 'Distributor'],
  commercial: ['Ticari iş ortağı', 'Commercial partner'],
} as const satisfies Record<string, Translation>;

export const formLabels = {
  company: ['Firma adı', 'Company name'],
  person: ['Yetkili adı ve soyadı', 'Contact name'],
  country: ['Firma ülkesi', 'Company country'],
  phone: ['Telefon', 'Phone'],
  email: ['E-posta', 'Email'],
  requestType: ['Talep türü', 'Request type'],
  productId: ['Katalog ürünü', 'Catalogue product'],
  productName: ['Ürün adı', 'Product name'],
  quantity: ['Miktar ve birim', 'Quantity and unit'],
  deliveryCountry: ['Teslimat ülkesi', 'Delivery country'],
  delivery: ['Beklenen teslim tarihi', 'Requested delivery date'],
  notes: ['Açıklama', 'Description'],
  category: ['Başvuru alanı', 'Application area'],
  supplierProducts: ['Ürün grupları', 'Product groups'],
  supplierCapacity: ['Tedarik kapasitesi', 'Supply capacity'],
  distributorMarkets: ['Dağıtım ülkeleri ve pazarları', 'Distribution markets'],
  distributorChannels: ['Dağıtım kanalları', 'Distribution channels'],
  partnerArea: ['İş ortaklığı alanı', 'Area of cooperation'],
  partnerScope: ['Önerilen iş birliği kapsamı', 'Proposed scope of cooperation'],
} as const satisfies Record<string, Translation>;

type FormField = keyof typeof formLabels;
export type Values = Partial<Record<FormField, string>>;
export type FormKind = 'quote' | 'contact' | 'partnership';
type ErrorCode = 'required' | 'choice' | 'email' | 'phone' | 'length' | 'date';
export type FieldErrors = Partial<Record<FormField, ErrorCode>>;
export const formErrorMessages: Record<ErrorCode, Translation> = {
  required: ['Bu alanı doldurun.', 'Complete this field.'],
  choice: ['Listeden geçerli bir seçenek seçin.', 'Choose a valid option.'],
  email: ['Geçerli bir e-posta adresi girin.', 'Enter a valid email address.'],
  phone: ['Ülke koduyla başlayan uluslararası numarayı girin. Örnek +90 555 555 55 55.', 'Enter an international number starting with the country code. Example +90 555 555 55 55.'],
  length: ['Bu alan izin verilen uzunluğu aşıyor.', 'This field exceeds the allowed length.'],
  date: ['Geçerli bir tarih girin.', 'Enter a valid date.'],
};

export const partnerFields: Record<keyof typeof partnerTypes, readonly FormField[]> = {
  supplier: ['supplierProducts', 'supplierCapacity'],
  distributor: ['distributorMarkets', 'distributorChannels'],
  commercial: ['partnerArea', 'partnerScope'],
};
export const quoteFields: readonly (readonly FormField[])[] = [
  ['company', 'person', 'country', 'phone', 'email'],
  ['requestType', 'productId'],
  ['productName', 'quantity', 'deliveryCountry', 'delivery', 'notes'],
];

export function prefillQuoteProduct(saved: { draft: Values; step: number }, productId: string | null, approvedIds: readonly string[]) {
  if (!productId || saved.draft.productId === productId || !approvedIds.includes(productId)) return saved;
  return { draft: { ...saved.draft, productId, requestType: 'sourcing' }, step: Math.min(1, saved.step) };
}
const contactFields = ['person', 'company', 'email', 'phone', 'notes'] as const;
const partnerCommon = ['category', 'company', 'person', 'country', 'phone', 'email'] as const;
const fieldLengths: Partial<Record<FormField, number>> = { productId: 100, phone: 35, email: 180, notes: 1600, partnerScope: 320, supplierCapacity: 160, distributorChannels: 160 };

export function fieldLength(field: FormField) { return fieldLengths[field] ?? 120; }

export function normalizePhone(value: string) { return value.replace(/[ ().-]/g, ''); }

export function isEmail(value: string) {
  // Header-safe, plain mailbox address without a display name or list delimiters.
  return /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i.test(value);
}

function isDefinedKey<T extends object>(options: T, key: string): key is Extract<keyof T, string> {
  return Object.hasOwn(options, key);
}

export function partnerDetailFields(category: string) {
  return isDefinedKey(partnerFields, category) ? partnerFields[category] : [];
}

export function formFields(kind: FormKind, data: Values): readonly FormField[] {
  if (kind === 'quote') return quoteFields.flat();
  if (kind === 'contact') return contactFields;
  return [...partnerCommon, ...partnerDetailFields(data.category ?? ''), 'notes'];
}

export function cleanValues(kind: FormKind, input: unknown): Values {
  const values: Values = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return values;
  const raw = input as Record<string, unknown>;
  for (const key of Object.keys(formLabels) as FormField[]) {
    const value = raw[key];
    if (typeof value === 'string') values[key] = value.trim();
  }
  const clean: Values = {};
  for (const key of formFields(kind, values)) if (values[key]) clean[key] = values[key];
  return clean;
}

function requiredFields(kind: FormKind, values: Values): readonly FormField[] {
  if (kind === 'contact') return ['person', 'email', 'notes'];
  if (kind === 'partnership') {
    return [...partnerCommon, ...partnerDetailFields(values.category ?? '').slice(0, 1), 'notes'];
  }
  const required: FormField[] = ['company', 'person', 'country', 'email', 'phone', 'requestType', 'notes'];
  if (values.requestType !== 'partnership') required.push('deliveryCountry');
  if (values.requestType === 'sourcing' || values.productId) {
    required.push('quantity');
    if (!values.productId) required.push('productName');
  }
  return required;
}

export function validateForm(kind: FormKind, values: Values, productIds: readonly string[], fields = formFields(kind, values)): FieldErrors {
  const errors: FieldErrors = {};
  const required = requiredFields(kind, values);
  for (const key of fields) {
    const input = (values[key] ?? '').trim();
    if (!input) {
      if (required.includes(key)) errors[key] = 'required';
      continue;
    }
    if (input.length > fieldLength(key) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(input)) errors[key] = 'length';
    else if (key === 'email' && !isEmail(input)) errors[key] = 'email';
    else if (key === 'phone' && !/^\+[1-9]\d{6,14}$/.test(normalizePhone(input))) errors[key] = 'phone';
    else if (key === 'requestType' && !isDefinedKey(requestTypes, input)) errors[key] = 'choice';
    else if (key === 'category' && !isDefinedKey(partnerTypes, input)) errors[key] = 'choice';
    else if (key === 'productId' && !productIds.includes(input)) errors[key] = 'choice';
    else if (key === 'delivery' && (!/^\d{4}-\d\d-\d\d$/.test(input) || !Number.isFinite(Date.parse(input)) || new Date(input).toISOString().slice(0, 10) !== input)) errors[key] = 'date';
  }
  return errors;
}
