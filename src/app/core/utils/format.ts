/** 01034461877 => 201034461877 (للواتساب) */
export const toInternational = (localPhone: string): string => {
  const digits = localPhone.replace(/\D/g, '');
  if (digits.startsWith('20')) return digits;
  return '20' + digits.replace(/^0/, '');
};

/** 01034461877 => "010 3446 1877" (نفس شكل Branch Directory) */
export const formatPhone = (localPhone: string): string => {
  const d = localPhone.replace(/\D/g, '');
  return d.length === 11 ? `${d.slice(0, 3)} ${d.slice(3, 7)} ${d.slice(7)}` : localPhone;
};

/** 100000 => "100,000" (سنة زي 2004 بتتكتب من غير فاصلة) */
export const formatNumber = (value: number, plain = false): string =>
  plain ? String(value) : value.toLocaleString('en-US');
