import { money, BILLING } from './utils';

/* "From $300 one time" from a service's lowest package. */
export function fromPrice(f) {
  if (!f) return '';
  const per = BILLING[f.billing] || f.billing || '';
  return `From ${money(f.price, f.currency)}${per && f.billing !== 'one-time' ? ` ${per}` : ''}`;
}
