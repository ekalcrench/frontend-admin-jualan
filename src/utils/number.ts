export const numberFormat = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 2,
});

export const zeroDigitNumberFormat = new Intl.NumberFormat("id-ID");

export function formatZeroDigitNumber(value: number): string {
  return zeroDigitNumberFormat.format(Number.isFinite(value) ? value : 0);
}
