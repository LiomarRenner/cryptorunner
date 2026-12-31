import { describe, expect, it } from 'vitest';
import { seriesColor, themes } from '@/theme/themes';
import { AA_NORMAL_TEXT, contrastRatio } from '@/utils/contrast';

const { colors } = themes;

describe('change badge contrast', () => {
  it('meets WCAG AA for the gain badge text', () => {
    expect(contrastRatio(colors.on_gain, colors.gain)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });

  it('meets WCAG AA for the loss badge text', () => {
    expect(contrastRatio(colors.on_loss, colors.loss)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });
});

describe('coin badge contrast', () => {
  it('meets WCAG AA for the symbol on the neutral badge', () => {
    expect(contrastRatio(colors.on_coin_badge, colors.coin_badge)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });
});

describe('series colors', () => {
  it('stay visible on the screen background (WCAG 1.4.11)', () => {
    for (const color of themes.series) {
      expect(contrastRatio(color, colors.deep_black), color).toBeGreaterThanOrEqual(3);
    }
  });

  it('wrap around past the last color', () => {
    expect(seriesColor(themes.series.length)).toBe(seriesColor(0));
  });
});

describe('tab bar icon contrast', () => {
  it('keeps inactive icons visible on their circle (WCAG 1.4.11)', () => {
    expect(contrastRatio(colors.tab_inactive, colors.tab_icon_surface)).toBeGreaterThanOrEqual(3);
  });
});
