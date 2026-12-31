// Utility for Nepali Bikram Sambat (BS) and numeral handling

const devanagariDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliNumber(num) {
  if (num === null || num === undefined) return '';
  return String(num).replace(/[0-9]/g, (digit) => devanagariDigits[parseInt(digit, 10)]);
}

export function fromNepaliNumber(str) {
  if (!str) return '';
  return String(str).replace(/[०-९]/g, (digit) => devanagariDigits.indexOf(digit));
}

// Nepali Months
export const NEPALI_MONTHS_NE = [
  'बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज',
  'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'
];

export const NEPALI_MONTHS_EN = [
  'Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
  'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
];

export const NEPALI_DAYS_NE = [
  'आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'
];

export const NEPALI_DAYS_EN = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

// Approximate BS Date representation for realistic Nepali UX
export function getApproxNepaliDate(isNepali = true) {
  const today = new Date();
  // English to approximate BS: year is roughly Gregorian + 56/57
  const bsYear = 2081;
  // Current month approx: September is Bhadra/Ashwin
  const bsMonthIdx = 4; // Bhadra
  const bsDay = 31;
  const dayIdx = today.getDay();

  if (isNepali) {
    return `${toNepaliNumber(bsYear)} ${NEPALI_MONTHS_NE[bsMonthIdx]} ${toNepaliNumber(bsDay)}, ${NEPALI_DAYS_NE[dayIdx]}`;
  }
  return `${NEPALI_MONTHS_EN[bsMonthIdx]} ${bsDay}, ${bsYear} BS (${NEPALI_DAYS_EN[dayIdx]})`;
}
