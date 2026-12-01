// Missing-bit solver: fill in the unknown bits of a pattern like "1010YYY0",
// optionally finding the combination that equals a target decimal value.

/** At most this many unknown bits (2^10 = 1,024 combinations). */
export const MAX_UNKNOWNS = 10;
/** Rows shown before the list is cut short. */
export const MAX_ROWS = 16;

/** Example patterns offered as one-click buttons. */
export const PRESETS = [
  { label: '101X0010', pattern: '101X0010', target: '' },
  { label: '000XXX01 = 25', pattern: '000XXX01', target: '25' },
  { label: '1010YYY0 = 160', pattern: '1010YYY0', target: '160' },
];

/**
 * Solve a pattern.
 * Any character other than 0 or 1 (a letter, ? or _) is an unknown bit.
 *
 * @param {string} patternText e.g. "1010YYY0" (whitespace ignored)
 * @param {string} targetText optional whole decimal number, e.g. "160"
 * @returns {{
 *   pattern: string,          // cleaned pattern
 *   error: string,            // '' when valid
 *   valid: boolean,           // a non-empty pattern without errors
 *   unknowns: string,         // the unknown characters in order, e.g. "YYY"
 *   rows: Array<{ wild: string, dec: string, match: boolean, chars: Array<{ c: string, wild: boolean }> }>,
 *   answer: string,
 *   answerOk: boolean,        // whether the answer card shows as a success
 *   hint: string,
 *   moreText: string,         // '' when every row is shown
 * }}
 */
export function solvePattern(patternText, targetText) {
  const pattern = patternText.replace(/\s/g, '');
  const result = {
    pattern,
    error: '',
    valid: false,
    unknowns: '',
    rows: [],
    answer: '',
    answerOk: false,
    hint: '',
    moreText: '',
  };

  if (pattern && !/^[01A-Za-z?_]+$/.test(pattern)) result.error = 'Use 0, 1, and letters or ? for unknown bits.';
  else if (pattern.length > 32) result.error = 'Keep the pattern to 32 bits or fewer.';

  const wildIdx = [];
  for (let i = 0; i < pattern.length; i++) if (pattern[i] !== '0' && pattern[i] !== '1') wildIdx.push(i);
  if (!result.error && wildIdx.length > MAX_UNKNOWNS) result.error = `Up to ${MAX_UNKNOWNS} unknown bits at a time.`;

  const targetStr = targetText.trim();
  const hasTarget = /^\d+$/.test(targetStr);
  if (!result.error && targetStr && !hasTarget) result.error = 'Target must be a whole decimal number.';
  const target = hasTarget ? parseInt(targetStr, 10) : null;

  result.valid = !result.error && pattern.length > 0;
  result.unknowns = wildIdx.map((i) => pattern[i]).join('');
  if (!result.valid) return result;

  const n = wildIdx.length;
  const len = pattern.length;
  // Value of the fixed 1s, with every unknown treated as 0.
  const base = parseInt(pattern.split('').map((c) => (c === '1' ? '1' : '0')).join(''), 2);
  // Place value of each unknown position.
  const weights = wildIdx.map((i) => 2 ** (len - 1 - i));

  // Try every combination of the unknown bits.
  const all = [];
  for (let k = 0; k < 2 ** n; k++) {
    const digits = n ? k.toString(2).padStart(n, '0') : '';
    const chars = pattern.split('');
    wildIdx.forEach((pos, j) => {
      chars[pos] = digits[j];
    });
    const dec = parseInt(chars.join(''), 2);
    all.push({
      wild: n ? digits : '—',
      dec: String(dec),
      match: target !== null && dec === target,
      chars: chars.map((c, i) => ({ c, wild: wildIdx.includes(i) })),
    });
  }

  const matches = all.filter((r) => r.match);
  if (target !== null) {
    result.rows = all.length <= MAX_ROWS ? all : matches;
    if (all.length > MAX_ROWS) result.moreText = `Showing matches only (${all.length} combinations checked).`;
    if (matches.length) {
      result.answerOk = true;
      result.answer = matches.map((r) => (n ? `${result.unknowns} = ${r.wild}` : `Already ${target}`)).join('  |  ');
    } else {
      result.answer = `No fit for ${target}`;
    }
    result.hint =
      target - base < 0
        ? `Fixed 1s already add up to ${base}, more than ${target}, so no digits can fit.`
        : `Fixed 1s add up to ${base}. ` +
          (n ? `Unknown places are worth ${weights.join(', ')}, so they must add up to ${target - base}.` : '');
  } else {
    result.rows = all.slice(0, MAX_ROWS);
    if (all.length > MAX_ROWS) result.moreText = `Showing ${MAX_ROWS} of ${all.length}. Add a target to filter.`;
    result.answerOk = n > 0;
    result.answer = n
      ? all
          .slice(0, 2)
          .map((r) => `${result.unknowns}=${r.wild} → ${r.dec}`)
          .join('  |  ') + (all.length > 2 ? '  …' : '')
      : `Value = ${base}`;
    result.hint = `Fixed 1s add up to ${base}. ` + (n ? `Each unknown place adds ${weights.join(', ')} when it is 1.` : '');
  }
  return result;
}
