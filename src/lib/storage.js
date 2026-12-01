// Storage units: bits, bytes, KB, MB, GB, TB with a ×1024 (binary) or ×1000 (SI) multiplier.

import { fmt, withCommas } from './format.js';

export const UNITS = [
  { id: 'bit', label: 'Bit' },
  { id: 'B', label: 'Byte' },
  { id: 'KB', label: 'KB' },
  { id: 'MB', label: 'MB' },
  { id: 'GB', label: 'GB' },
  { id: 'TB', label: 'TB' },
];

export const BASES = [
  { value: 1024, label: '×1024 binary' },
  { value: 1000, label: '×1000 SI' },
];

/** How many bits are in one of each unit, for a given multiplier (1024 or 1000). */
export function unitFactors(base) {
  return {
    bit: 1,
    B: 8,
    KB: 8 * base,
    MB: 8 * base ** 2,
    GB: 8 * base ** 3,
    TB: 8 * base ** 4,
  };
}

/**
 * Convert an amount typed in one unit into every unit.
 * @returns {Array<{ id: string, label: string, value: string }>} formatted values ("—" if the amount isn't a number)
 */
export function convertAmount(amountText, fromUnit, base) {
  const factors = unitFactors(base);
  const amount = parseFloat(amountText);
  const totalBits = Number.isFinite(amount) ? amount * factors[fromUnit] : null;
  return UNITS.map((u) => ({
    ...u,
    value: totalBits === null ? '—' : fmt(totalBits / factors[u.id]),
  }));
}

/** The quick-fact tiles shown above the converter. */
export function storageFacts(base) {
  const b = withCommas(base);
  return [
    { q: 'Highest value in 1 bit', a: '1', accent: true },
    { q: 'Bits in 1 byte', a: '8' },
    { q: 'Bytes in 1 KB', a: b },
    { q: 'KB in 1 MB', a: b },
    { q: 'MB in 1 GB', a: b },
  ];
}
