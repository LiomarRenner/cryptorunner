// WCAG 2.x contrast helpers: https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio

// Minimum contrast ratio for normal-size text at level AA.
export const AA_NORMAL_TEXT = 4.5;

const HEX_COLOR = /^#([0-9a-f]{6})$/i;

const channelToLinear = (channel: number): number => {
  const srgb = channel / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
};

// Relative luminance of a #RRGGBB color, from 0 (black) to 1 (white).
export const relativeLuminance = (hex: string): number => {
  const match = HEX_COLOR.exec(hex);
  if (!match) throw new Error(`Expected a #RRGGBB color, got "${hex}"`);
  const value = parseInt(match[1], 16);
  const r = channelToLinear((value >> 16) & 0xff);
  const g = channelToLinear((value >> 8) & 0xff);
  const b = channelToLinear(value & 0xff);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Ratio from 1 (no contrast) to 21 (black on white); the order of the colors does not matter.
export const contrastRatio = (foreground: string, background: string): number => {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
};

// Picks whichever candidate reads best on the background.
export const mostReadable = (background: string, candidates: readonly string[]): string => {
  if (candidates.length === 0) throw new Error('Expected at least one candidate color');
  return candidates.reduce((best, candidate) =>
    contrastRatio(candidate, background) > contrastRatio(best, background) ? candidate : best
  );
};
