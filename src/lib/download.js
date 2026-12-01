// Download calculator: file size (MB, bytes), speed (Mbps, bits) and time (seconds).
// The key fact: 1 byte = 8 bits, so MB × 8 = Mb.

import { raw } from './format.js';

/** Which value to solve for. */
export const SOLVE_FOR = [
  { id: 'time', label: 'Time' },
  { id: 'size', label: 'Size' },
  { id: 'speed', label: 'Speed' },
];

/** The three input fields. `key` matches the argument names of solveDownload. */
export const FIELDS = [
  { key: 'size', id: 'dl-size', label: 'File size (MB)', placeholder: 'e.g. 5' },
  { key: 'speed', id: 'dl-speed', label: 'Connection speed (Mbps)', placeholder: 'e.g. 10' },
  { key: 'time', id: 'dl-time', label: 'Download time (seconds)', placeholder: 'e.g. 16' },
];

/**
 * Solve for one of size / speed / time from the other two.
 * Inputs are the raw text of the fields; the one being solved for is ignored.
 * @returns {{ result: number|null, unit: string, sub: string, work: string }}
 */
export function solveDownload(solveFor, { size, speed, time }) {
  const S = parseFloat(size);
  const P = parseFloat(speed);
  const T = parseFloat(time);

  let result = null;
  let unit = '';
  let work = 'Fill in the other two values.';

  if (solveFor === 'time' && S > 0 && P > 0) {
    result = (S * 8) / P;
    unit = 'seconds';
    work = `${raw(S)} MB × 8 = ${raw(S * 8)} Mb\n${raw(S * 8)} Mb ÷ ${raw(P)} Mbps = ${raw(result)} s`;
  } else if (solveFor === 'size' && P > 0 && T > 0) {
    result = (P * T) / 8;
    unit = 'megabytes (MB)';
    work = `${raw(P)} Mbps × ${raw(T)} s = ${raw(P * T)} Mb\n${raw(P * T)} Mb ÷ 8 = ${raw(result)} MB`;
  } else if (solveFor === 'speed' && S > 0 && T > 0) {
    result = (S * 8) / T;
    unit = 'megabits per second';
    work = `${raw(S)} MB × 8 = ${raw(S * 8)} Mb\n${raw(S * 8)} Mb ÷ ${raw(T)} s = ${raw(result)} Mbps`;
  }

  let sub = '';
  if (result !== null && solveFor === 'time' && result >= 60) {
    sub = `≈ ${Math.floor(result / 60)} min ${raw(result % 60)} s`;
  }
  if (result !== null && solveFor === 'size') sub = `= ${raw(result * 8)} Mb`;

  return { result, unit, sub, work };
}
