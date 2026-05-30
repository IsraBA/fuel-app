/** Pure formatting helpers used across the UI. */

/** Groups the integer part with thousands separators (e.g. 24938 → "24,938"). */
export function groupThousands(value: number): string {
  return Math.trunc(Math.abs(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** Fixed-decimal string (e.g. 12.5 → "12.5"). */
export function formatDecimal(value: number, digits = 1): string {
  return value.toFixed(digits);
}

/** Splits an amount into grouped whole part and 2-digit cents. */
export function splitMoney(amount: number): { whole: string; cents: string } {
  const [, cents = '00'] = amount.toFixed(2).split('.');
  return { whole: groupThousands(amount), cents };
}

/** Formats an ISO date as DD/MM/YYYY. */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

/** Formats an ISO date as DD/MM/YYYY HH:MM. */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${formatDate(iso)} ${hh}:${mi}`;
}
