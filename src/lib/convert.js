// Base converter maths: parse a value typed in one base and describe it in the others.

import { groupNibbles, isPrintable, withCommas } from './format.js';

/** Largest value the converter accepts (32 bits). */
export const MAX_VALUE = 4294967295;

/** Input modes: id, button label, input label, placeholder. */
export const MODES = [
  { id: 'dec', label: 'Dec', inputLabel: 'Decimal value', placeholder: 'e.g. 46' },
  { id: 'bin', label: 'Bin', inputLabel: 'Binary value', placeholder: 'e.g. 1101' },
  { id: 'hex', label: 'Hex', inputLabel: 'Hex value', placeholder: 'e.g. 2E' },
  { id: 'ascii', label: 'ASCII', inputLabel: 'Character(s)', placeholder: 'e.g. a' },
];

/**
 * Parse the text typed in a given mode.
 * Spaces and underscores are ignored for numeric modes; ASCII mode uses the first character.
 * @returns {{ value: number } | { error: string }}
 */
export function parseValue(text, mode) {
  const x = mode === 'ascii' ? text : text.replace(/[\s_]/g, '');
  if (!x) return { error: 'Type a value to convert.' };

  let value;
  if (mode === 'dec') {
    if (!/^\d+$/.test(x)) return { error: 'Decimal uses the digits 0–9 only.' };
    value = parseInt(x, 10);
  } else if (mode === 'bin') {
    if (!/^[01]+$/.test(x)) return { error: 'Binary uses 0 and 1 only.' };
    value = parseInt(x, 2);
  } else if (mode === 'hex') {
    const hex = x.replace(/^0x/i, '');
    if (!/^[0-9a-f]+$/i.test(hex)) return { error: 'Hex uses 0–9 and A–F.' };
    value = parseInt(hex, 16);
  } else {
    value = x.charCodeAt(0);
  }

  if (value > MAX_VALUE) return { error: 'Keep it under 4,294,967,295 (32 bits).' };
  return { value };
}

/** Write a value as text in the given mode (the inverse of parseValue). */
export function toText(value, mode) {
  if (mode === 'dec') return String(value);
  if (mode === 'bin') return value.toString(2);
  if (mode === 'hex') return value.toString(16).toUpperCase();
  return String.fromCharCode(value);
}

/**
 * Text to show after switching to `nextMode`, keeping the same value.
 * Returns '' when there is no valid value or it has no printable ASCII character.
 */
export function textForMode(value, nextMode) {
  if (value === null) return '';
  if (nextMode === 'ascii' && !isPrintable(value)) return '';
  return toText(value, nextMode);
}

/** Binary string padded to 8, 16, or the next multiple of 4 bits, grouped in nibbles. */
export function paddedBinary(value) {
  const width = value <= 255 ? 8 : value <= 65535 ? 16 : Math.ceil(value.toString(2).length / 4) * 4;
  return groupNibbles(value.toString(2).padStart(width, '0'));
}

/**
 * The clickable bit grid: 8 cells up to 255, otherwise 16 (shown only up to 65,535).
 * Most significant bit first.
 */
export function bitGrid(value) {
  const width = value === null || value <= 255 ? 8 : 16;
  const cells = [];
  for (let i = width - 1; i >= 0; i--) {
    const place = 2 ** i;
    const on = value !== null && Math.floor(value / place) % 2 === 1;
    cells.push({ place, on });
  }
  return cells;
}

/**
 * New value and mode after flipping the bit worth `place`.
 * If the result isn't a printable character, ASCII mode falls back to decimal.
 */
export function flipBit(value, place, on, mode) {
  const next = (value || 0) + (on ? -place : place);
  const nextMode = mode === 'ascii' && !isPrintable(next) ? 'dec' : mode;
  return { mode: nextMode, text: toText(next, nextMode) };
}

/** "32 + 8 + 4 + 2 = 46" — the place values of every 1 bit. */
export function placeValueSum(value) {
  if (value === 0) return 'No bits on = 0';
  const bits = value.toString(2);
  const places = [];
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === '1') places.push(withCommas(2 ** (bits.length - 1 - i)));
  }
  return places.join(' + ') + ' = ' + withCommas(value);
}

/**
 * Repeated division by 2 (only for 1–65,535 so the list stays short).
 * Reading the remainders bottom → top gives the binary number.
 */
export function divideByTwoSteps(value) {
  const steps = [];
  if (value === null || value <= 0 || value > 65535) return steps;
  let n = value;
  while (n > 0) {
    const q = Math.floor(n / 2);
    steps.push({ line: `${n} ÷ 2 = ${q}`, remainder: n % 2 });
    n = q;
  }
  return steps;
}

/** Per-character breakdown for multi-character ASCII input (first 16 characters). */
export function wordBreakdown(text) {
  return Array.from(text)
    .slice(0, 16)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return { ch, dec: String(code), bin: code.toString(2).padStart(8, '0') };
    });
}
