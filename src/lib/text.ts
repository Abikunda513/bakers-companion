import { formatLen, formatTemp, type LenUnit, type TempUnit } from './units';

/**
 * Render step-text tokens in the user's units:
 *   {{oven:180}} → "180°C" / "350°F"   {{temp:43}} → "43°C" / "109°F"
 *   {{len:20}}   → "20 cm" / "8″"
 */
export function renderTokens(text: string, units: { temp: TempUnit; length: LenUnit }): string {
  return text.replace(/\{\{(oven|temp|len):(\d+(?:\.\d+)?)\}\}/g, (_m, kind: string, num: string) => {
    const n = parseFloat(num);
    if (kind === 'len') return formatLen(n, units.length);
    return formatTemp(n, units.temp, kind === 'oven');
  });
}
