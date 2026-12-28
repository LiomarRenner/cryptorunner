import { describe, expect, it } from 'vitest';
import { boldTextWeight, fontFamilyFor } from '@/theme/fonts';

describe('boldTextWeight', () => {
  it('steps each weight up once and stops at bold', () => {
    expect(boldTextWeight(400)).toBe(500);
    expect(boldTextWeight(500)).toBe(700);
    expect(boldTextWeight(700)).toBe(700);
  });
});

describe('fontFamilyFor', () => {
  it('uses a different family per weight', () => {
    const families = new Set([400, 500, 700].map(w => fontFamilyFor(w as 400 | 500 | 700, 'android')));
    expect(families.size).toBe(3);
  });

  it('names fonts differently on iOS and Android', () => {
    expect(fontFamilyFor(400, 'ios')).not.toBe(fontFamilyFor(400, 'android'));
  });

  it('picks the next weight when Bold Text is on', () => {
    expect(fontFamilyFor(400, 'ios', true)).toBe(fontFamilyFor(500, 'ios'));
    expect(fontFamilyFor(700, 'ios', true)).toBe(fontFamilyFor(700, 'ios'));
  });
});
