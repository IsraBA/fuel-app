import { describe, it, expect } from 'vitest';
import { groupThousands, splitMoney } from './format';

describe('groupThousands', () => {
  it('adds thousands separators', () => {
    expect(groupThousands(24938)).toBe('24,938');
    expect(groupThousands(500)).toBe('500');
    expect(groupThousands(1234567)).toBe('1,234,567');
  });
});

describe('splitMoney', () => {
  it('splits into grouped whole and 2-digit cents', () => {
    expect(splitMoney(24938.35)).toEqual({ whole: '24,938', cents: '35' });
    expect(splitMoney(8)).toEqual({ whole: '8', cents: '00' });
  });
});
