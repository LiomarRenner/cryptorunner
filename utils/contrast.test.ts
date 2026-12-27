import { describe, expect, it } from 'vitest';
import { contrastRatio, mostReadable, relativeLuminance } from '@/utils/contrast';

describe('relativeLuminance', () => {
  it('is 0 for black and 1 for white', () => {
    expect(relativeLuminance('#000000')).toBe(0);
    expect(relativeLuminance('#FFFFFF')).toBeCloseTo(1, 10);
  });

  it('accepts lower-case hex', () => {
    expect(relativeLuminance('#ff4d4f')).toBeCloseTo(relativeLuminance('#FF4D4F'), 10);
  });

  it('rejects anything that is not #RRGGBB', () => {
    for (const value of ['#FFF', 'red', '#GGGGGG', 'FFFFFF', '#FFFFFFFF']) {
      expect(() => relativeLuminance(value), value).toThrow(/#RRGGBB/);
    }
  });
});

describe('contrastRatio', () => {
  it('is 21 for black on white and 1 for a color on itself', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FF4D4F', '#FF4D4F')).toBe(1);
  });

  it('does not depend on the order of the colors', () => {
    expect(contrastRatio('#FFFFFF', '#FF4D4F')).toBe(contrastRatio('#FF4D4F', '#FFFFFF'));
  });

  it('matches known reference values', () => {
    // White on the coral loss color fails AA, which is why the badge text is dark.
    expect(contrastRatio('#FFFFFF', '#FF4D4F')).toBeCloseTo(3.27, 2);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
    // The lightest gray that still passes AA on white.
    expect(contrastRatio('#767676', '#FFFFFF')).toBeCloseTo(4.54, 2);
  });
});

describe('mostReadable', () => {
  it('picks the candidate with the highest contrast', () => {
    expect(mostReadable('#FFFF00', ['#FFFFFF', '#000000'])).toBe('#000000');
    expect(mostReadable('#0033AD', ['#000000', '#FFFFFF'])).toBe('#FFFFFF');
  });

  it('keeps the first candidate on a tie', () => {
    expect(mostReadable('#000000', ['#ffffff', '#FFFFFF'])).toBe('#ffffff');
    expect(mostReadable('#000000', ['#FFFFFF', '#ffffff'])).toBe('#FFFFFF');
  });

  it('rejects an empty candidate list', () => {
    expect(() => mostReadable('#000000', [])).toThrow();
  });
});
