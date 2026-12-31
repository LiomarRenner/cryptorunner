// Raw palette: every hex value lives here exactly once.
const palette = {
  deep_black: '#0A0A0A',
  surface_raised: '#1C1C1C',
  black: '#000000',
  primary_green: '#BCFF31',
  olive_green: '#99CC33',
  gray: '#94978F',
  mid_gray: '#888888',
  dark_gray: '#666666',
  red: '#E01925',
  coral_red: '#FF4D4F',
  white: '#FFFFFF',
};

// Semantic tokens reference the palette instead of repeating hex values.
const colors = {
  ...palette,
  text_muted: palette.mid_gray,
  accent_muted: palette.olive_green,
  on_primary: palette.black,
  divider: palette.dark_gray,
  divider_subtle: palette.mid_gray,
  gain: palette.primary_green,
  loss: palette.coral_red,
  // Text on the gain and loss change badges; dark text keeps both at WCAG AA.
  on_gain: palette.black,
  on_loss: palette.black,
  // Coin badges share one neutral style so only the accent and the gain/loss colors carry hue.
  // The circle is meant to be subtle on the background; the symbol carries the badge.
  coin_badge: palette.surface_raised,
  on_coin_badge: palette.gray,
  // Tab bar icons sit on a deep_black circle; inactive ones stay at 3:1 or more (WCAG 1.4.11).
  tab_icon_surface: palette.deep_black,
  tab_inactive: palette.gray,
};
export type Colors = typeof colors;

// Ordered colors for multi-part visuals such as the wallet allocation bar.
// Neighbors alternate lightness so adjacent slices stay apart.
const series = [
  palette.primary_green,
  palette.gray,
  palette.white,
  palette.dark_gray,
  palette.olive_green,
];

// Color of the slice at this position; the bar, its legend and the badge rings share it.
export const seriesColor = (index: number): string => series[index % series.length];

const shape = {
  borderRadius: 8,
  pill: 64,
};
export type Shape = typeof shape;

const spacing = {
  s4: 4,
  s8: 8,
  s12: 12,
  s16: 16,
  s24: 24,
  s32: 32,
};
export type Spacing = typeof spacing;

const fontSize = {
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
};
export type FontSize = typeof fontSize;

export const themes = {
  colors,
  series,
  spacing,
  fontSize,
  shape,
};

export type Theme = typeof themes;
