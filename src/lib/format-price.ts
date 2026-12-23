export default function formatPrice(amount: number, locale: string): string {
  const number = new Intl.NumberFormat(locale).format(amount);
  return `${number}\u00A0MAD`;
}
