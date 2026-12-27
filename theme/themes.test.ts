import { describe, expect, it } from 'vitest';
import { themes } from '@/theme/themes';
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
