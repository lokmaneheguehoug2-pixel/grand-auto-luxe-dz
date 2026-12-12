export function normalizeLegacyPhone(value: string): string | null {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("213")) digits = `0${digits.slice(3)}`;
  if (digits.length === 9) digits = `0${digits}`;
  return /^0\d{9}$/.test(digits) ? digits : null;
}

export function legacyPhoneEmail(value: string): string | null {
  const phone = normalizeLegacyPhone(value);
  return phone ? `legacy-${phone}@accounts.grandautoluxe.com` : null;
}
