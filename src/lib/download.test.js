import { describe, expect, it } from 'vitest';
import { solveDownload } from './download.js';

describe('solveDownload', () => {
  it('Q4.1: 5 MB at 10 Mbps takes 4 s', () => {
    const r = solveDownload('time', { size: '5', speed: '10', time: '' });
    expect(r.result).toBe(4);
    expect(r.unit).toBe('seconds');
    expect(r.work).toBe('5 MB × 8 = 40 Mb\n40 Mb ÷ 10 Mbps = 4 s');
  });

  it('Q4.3: 100 MB at 25 Mbps takes 32 s', () => {
    expect(solveDownload('time', { size: '100', speed: '25', time: '' }).result).toBe(32);
  });

  it('adds minutes for long downloads', () => {
    expect(solveDownload('time', { size: '100', speed: '10', time: '' }).sub).toBe('≈ 1 min 20 s');
  });

  it('Q4.4: 10 Mbps for 16 s downloads 20 MB', () => {
    const r = solveDownload('size', { size: '', speed: '10', time: '16' });
    expect(r.result).toBe(20);
    expect(r.sub).toBe('= 160 Mb');
  });

  it('Q4.5: 8 Mbps for 40 s downloads 40 MB', () => {
    expect(solveDownload('size', { size: '', speed: '8', time: '40' }).result).toBe(40);
  });

  it('solves for speed', () => {
    const r = solveDownload('speed', { size: '5', speed: '', time: '4' });
    expect(r.result).toBe(10);
    expect(r.unit).toBe('megabits per second');
  });

  it('asks for more input when values are missing', () => {
    const r = solveDownload('time', { size: '5', speed: '', time: '' });
    expect(r.result).toBeNull();
    expect(r.work).toBe('Fill in the other two values.');
  });
});
