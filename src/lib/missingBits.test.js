import { describe, expect, it } from 'vitest';
import { solvePattern } from './missingBits.js';

describe('solvePattern', () => {
  it('returns nothing for an empty pattern', () => {
    const r = solvePattern('', '');
    expect(r.valid).toBe(false);
    expect(r.error).toBe('');
  });

  it('lists every combination without a target', () => {
    const r = solvePattern('101X0010', '');
    expect(r.valid).toBe(true);
    expect(r.unknowns).toBe('X');
    expect(r.rows.map((row) => row.dec)).toEqual(['162', '178']);
    expect(r.answer).toBe('X=0 → 162  |  X=1 → 178');
    expect(r.hint).toBe('Fixed 1s add up to 162. Each unknown place adds 16 when it is 1.');
  });

  it('finds the combination that hits the target (000XXX01 = 25)', () => {
    const r = solvePattern('000XXX01', '25');
    expect(r.answerOk).toBe(true);
    expect(r.answer).toBe('XXX = 110');
    expect(r.rows.filter((row) => row.match)).toHaveLength(1);
    expect(r.hint).toBe('Fixed 1s add up to 1. Unknown places are worth 16, 8, 4, so they must add up to 24.');
  });

  it('solves 1010YYY0 = 160', () => {
    expect(solvePattern('1010YYY0', '160').answer).toBe('YYY = 000');
  });

  it('reports when nothing fits', () => {
    const r = solvePattern('1111XXXX', '10');
    expect(r.answerOk).toBe(false);
    expect(r.answer).toBe('No fit for 10');
    expect(r.hint).toMatch(/already add up to 240/);
  });

  it('shows only matches when there are more than 16 combinations', () => {
    const r = solvePattern('XXXXX', '7');
    expect(r.rows).toHaveLength(1);
    expect(r.moreText).toBe('Showing matches only (32 combinations checked).');
  });

  it('validates input', () => {
    expect(solvePattern('10#1', '').error).toMatch(/letters or \?/);
    expect(solvePattern('X'.repeat(11), '').error).toMatch(/Up to 10/);
    expect(solvePattern('10X', 'abc').error).toMatch(/whole decimal/);
  });
});
