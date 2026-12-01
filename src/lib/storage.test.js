import { describe, expect, it } from 'vitest';
import { convertAmount, storageFacts, unitFactors } from './storage.js';

const byId = (rows) => Object.fromEntries(rows.map((r) => [r.id, r.value]));

describe('storage units', () => {
  it('uses ×1024 binary multiples', () => {
    expect(unitFactors(1024).MB).toBe(8 * 1024 * 1024);
    const rows = byId(convertAmount('1', 'MB', 1024));
    expect(rows.bit).toBe('8,388,608');
    expect(rows.B).toBe('1,048,576');
    expect(rows.KB).toBe('1,024');
    expect(rows.GB).toBe('0.001'); // 1/1024 rounded to 4 dp
  });

  it('uses ×1000 SI multiples', () => {
    const rows = byId(convertAmount('1', 'MB', 1000));
    expect(rows.B).toBe('1,000,000');
    expect(rows.GB).toBe('0.001');
    expect(rows.TB).toBe('1.000e-6');
  });

  it('shows dashes for a non-number', () => {
    expect(byId(convertAmount('abc', 'MB', 1024)).KB).toBe('—');
  });

  it('labels the fact tiles with the chosen multiplier', () => {
    expect(storageFacts(1000)[2]).toEqual({ q: 'Bytes in 1 KB', a: '1,000' });
  });
});
