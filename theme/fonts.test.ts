import { describe, expect, it } from 'vitest';
import { boldTextWeight, fontFamilyFor } from '@/theme/fonts';

describe('boldTextWeight', () => {
  it('steps each weight up once and stops at bold', () => {
    expect(boldTextWeight(400)).toBe(500);
    expect(boldTextWeight(500)).toBe(600);
    expect(boldTextWeight(600)).toBe(700);
    expect(boldTextWeight(700)).toBe(700);
  });
});

describe('fontFamilyFor', () => {
  it('uses a different family per weight', () => {
    expect(new Set([fontFamilyFor(400), fontFamilyFor(500), fontFamilyFor(700)]).size).toBe(3);
  });

  it('picks the next weight when Bold Text is on', () => {
    expect(fontFamilyFor(400, true)).toBe(fontFamilyFor(500));
    expect(fontFamilyFor(500, true)).not.toBe(fontFamilyFor(700, true));
    expect(fontFamilyFor(700, true)).toBe(fontFamilyFor(700));
  });
});
