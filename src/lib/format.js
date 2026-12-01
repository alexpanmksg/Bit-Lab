// Small formatting helpers shared by the tools.

/** Round to at most 4 decimal places and return a plain string (no thousands separators). */
export function raw(n) {
  return String(Math.round(n * 10000) / 10000);
}

/**
 * Format a number for display: "—" for missing/infinite values, scientific
 * notation for tiny values, otherwise up to 4 decimals with thousands separators.
 */
export function fmt(n) {
  if (n === null || !Number.isFinite(n)) return '—';
  if (n !== 0 && Math.abs(n) < 0.0001) return n.toExponential(3);
  return (Math.round(n * 10000) / 10000).toLocaleString('en-US', { maximumFractionDigits: 4 });
}

/** Printable ASCII range: space (32) to tilde (126). */
export function isPrintable(code) {
  return code >= 32 && code <= 126;
}

/** "00101110" → "0010 1110" (a space between every group of 4 bits). */
export function groupNibbles(bits) {
  return bits.replace(/(.{4})(?=.)/g, '$1 ');
}

/** 1024 → "1,024" */
export function withCommas(n) {
  return n.toLocaleString('en-US');
}
