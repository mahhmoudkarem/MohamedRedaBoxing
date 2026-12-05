import { CURRENCY } from '../data/academy.data';

/** 4800 => "EGP 4,800" */
export const formatPrice = (value: number): string =>
  `${CURRENCY} ${value.toLocaleString('en-US')}`;

/** 1 => "1 Month", 3 => "3 Months" */
export const formatDuration = (months: number): string =>
  `${months} ${months === 1 ? 'Month' : 'Months'}`;

/** السعر الشهري (مقرب) */
export const perMonth = (price: number, months: number): number => Math.round(price / months);

/** نسبة التوفير مقارنة بالاشتراك الشهري (0 لو مفيش توفير) */
export const savingPercent = (price: number, months: number, monthlyPrice: number): number => {
  const full = monthlyPrice * months;
  return full > price ? Math.round(((full - price) / full) * 100) : 0;
};

/** 01034461877 => 201034461877 (للواتساب والـ tel:) */
export const toInternational = (localPhone: string): string => {
  const digits = localPhone.replace(/\D/g, '');
  if (digits.startsWith('20')) return digits;
  return '20' + digits.replace(/^0/, '');
};

/** 01034461877 => "0103 446 1877" */
export const formatPhone = (localPhone: string): string => {
  const d = localPhone.replace(/\D/g, '');
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : localPhone;
};
