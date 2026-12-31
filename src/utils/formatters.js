import { toNepaliNumber } from './nepaliDate';

export function formatCurrency(amount, isNepali = true) {
  if (amount === null || amount === undefined || isNaN(amount)) return isNepali ? 'रु. ०' : 'Rs. 0';
  const num = Math.round(amount).toLocaleString('en-IN');
  if (isNepali) {
    return `रु. ${toNepaliNumber(num)}`;
  }
  return `Rs. ${num}`;
}

export function formatWeight(kg, isNepali = true) {
  if (!kg && kg !== 0) return '';
  const num = Number(kg).toLocaleString('en-IN');
  if (isNepali) {
    return `${toNepaliNumber(num)} के.जी.`;
  }
  return `${num} kg`;
}
