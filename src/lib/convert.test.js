import { describe, expect, it } from 'vitest';
import {
  bitGrid,
  divideByTwoSteps,
  flipBit,
  paddedBinary,
  parseValue,
  placeValueSum,
  textForMode,
  toText,
  wordBreakdown,
} from './convert.js';

describe('parseValue', () => {
  it('parses each mode', () => {
    expect(parseValue('46', 'dec')).toEqual({ value: 46 });
    expect(parseValue('0010 1110', 'bin')).toEqual({ value: 46 });
    expect(parseValue('0x2e', 'hex')).toEqual({ value: 46 });
    expect(parseValue('.', 'ascii')).toEqual({ value: 46 });
  });

  it('rejects bad input with a helpful message', () => {
    expect(parseValue('', 'dec').error).toBe('Type a value to convert.');
    expect(parseValue('12a', 'dec').error).toMatch(/0–9/);
    expect(parseValue('102', 'bin').error).toMatch(/0 and 1/);
    expect(parseValue('G1', 'hex').error).toMatch(/A–F/);
    expect(parseValue('4294967296', 'dec').error).toMatch(/32 bits/);
  });
});

describe('text helpers', () => {
  it('round-trips through toText', () => {
    expect(toText(46, 'bin')).toBe('101110');
    expect(toText(46, 'hex')).toBe('2E');
    expect(toText(97, 'ascii')).toBe('a');
  });

  it('clears the text when switching to ASCII for a non-printable value', () => {
    expect(textForMode(7, 'ascii')).toBe('');
    expect(textForMode(null, 'dec')).toBe('');
    expect(textForMode(65, 'ascii')).toBe('A');
  });
});

describe('binary display', () => {
  it('pads to 8, 16 or a multiple of 4 bits', () => {
    expect(paddedBinary(46)).toBe('0010 1110');
    expect(paddedBinary(300)).toBe('0000 0001 0010 1100');
    expect(paddedBinary(70000)).toBe('0001 0001 0001 0111 0000');
  });

  it('builds an 8-cell grid for a byte, MSB first', () => {
    const grid = bitGrid(46);
    expect(grid).toHaveLength(8);
    expect(grid.map((c) => (c.on ? 1 : 0)).join('')).toBe('00101110');
    expect(grid[0].place).toBe(128);
    expect(bitGrid(300)).toHaveLength(16);
  });

  it('flips bits and falls back from ASCII to decimal when unprintable', () => {
    expect(flipBit(46, 1, false, 'dec')).toEqual({ mode: 'dec', text: '47' });
    expect(flipBit(65, 64, true, 'ascii')).toEqual({ mode: 'dec', text: '1' });
  });
});

describe('working', () => {
  it('writes the place-value sum', () => {
    expect(placeValueSum(46)).toBe('32 + 8 + 4 + 2 = 46');
    expect(placeValueSum(0)).toBe('No bits on = 0');
  });

  it('lists divide-by-2 steps', () => {
    const steps = divideByTwoSteps(46);
    expect(steps[0]).toEqual({ line: '46 ÷ 2 = 23', remainder: 0 });
    expect(steps.map((s) => s.remainder).reverse().join('')).toBe('101110');
    expect(divideByTwoSteps(70000)).toEqual([]);
  });

  it('breaks a word into characters', () => {
    expect(wordBreakdown('Hi')).toEqual([
      { ch: 'H', dec: '72', bin: '01001000' },
      { ch: 'i', dec: '105', bin: '01101001' },
    ]);
  });
});
