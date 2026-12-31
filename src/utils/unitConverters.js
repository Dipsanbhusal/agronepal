// Land area conversions for Nepal (Pahari vs Terai system)

export const SQM_PER_ROPANI = 508.72;
export const SQM_PER_AANA = 31.80;
export const SQM_PER_BIGHA = 6772.63;
export const SQM_PER_KATTHA = 338.63;
export const SQM_PER_HECTARE = 10000.0;

/**
 * Convert any unit to Square Meters
 */
export function toSquareMeters(value, unit) {
  const v = parseFloat(value) || 0;
  switch (unit) {
    case 'ropani':
      return v * SQM_PER_ROPANI;
    case 'aana':
      return v * SQM_PER_AANA;
    case 'bigha':
      return v * SQM_PER_BIGHA;
    case 'kattha':
      return v * SQM_PER_KATTHA;
    case 'hectare':
      return v * SQM_PER_HECTARE;
    case 'sqm':
    default:
      return v;
  }
}

/**
 * Convert Square Meters to a target unit
 */
export function fromSquareMeters(sqm, targetUnit) {
  switch (targetUnit) {
    case 'ropani':
      return sqm / SQM_PER_ROPANI;
    case 'aana':
      return sqm / SQM_PER_AANA;
    case 'bigha':
      return sqm / SQM_PER_BIGHA;
    case 'kattha':
      return sqm / SQM_PER_KATTHA;
    case 'hectare':
      return sqm / SQM_PER_HECTARE;
    case 'sqm':
    default:
      return sqm;
  }
}

/**
 * Convert between any two units
 */
export function convertArea(value, fromUnit, toUnit) {
  const sqm = toSquareMeters(value, fromUnit);
  return fromSquareMeters(sqm, toUnit);
}
