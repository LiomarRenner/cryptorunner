import { themes } from '@/theme/themes';
import { mostReadable } from '@/utils/contrast';

const { colors } = themes;

// Approximate brand colors. They are coin data rather than design tokens, so they
// live here instead of the theme palette. ADA, XRP and XLM use lighter blues than their current
// brand colors so the badge stays visible (3:1) on the near-black screen background.
const COIN_COLORS: Record<string, string> = {
  BTC: '#F7931A',
  ETH: '#627EEA',
  DOGE: '#C2A633',
  LTC: '#345D9D',
  XRP: '#346AA9',
  ADA: '#3468D1',
  SOL: '#9945FF',
  DOT: '#E6007A',
  LINK: '#2A5ADA',
  UNI: '#FF007A',
  BCH: '#8DC351',
  XLM: '#08B5E5',
  AVAX: '#E84142',
  MATIC: '#8247E5',
  SHIB: '#FFA409',
};

// Neutral gray for any symbol without a known color.
export const FALLBACK_COIN_COLOR = colors.text_muted;

const BADGE_TEXT_CANDIDATES = [colors.black, colors.white] as const;

// Diameter of the round coin badge, in px.
export const BADGE_SIZE = 44;

// Longest label that still fits the badge at the smallest font size.
export const MAX_BADGE_LABEL_LENGTH = 5;

// Shown when the symbol is empty, e.g. a malformed pair like "/USDT".
const UNKNOWN_LABEL = '?';

// Longer symbols get a smaller font so they fit inside the round badge.
const BADGE_FONT_SIZES = [13, 11, 10] as const;

export type CoinBadgeStyle = {
  label: string;
  backgroundColor: string;
  textColor: string;
  fontSize: number;
};

// "BTC/USDT" or "BTC-USDT" -> "BTC"; a bare symbol is returned as is.
export const baseSymbol = (pairOrSymbol: string): string =>
  pairOrSymbol.split(/[/-]/)[0].trim().toUpperCase();

export const coinColor = (symbol: string): string =>
  COIN_COLORS[baseSymbol(symbol)] ?? FALLBACK_COIN_COLOR;

export const knownCoinSymbols = (): string[] => Object.keys(COIN_COLORS);

const badgeFontSize = (label: string): number => {
  if (label.length <= 3) return BADGE_FONT_SIZES[0];
  if (label.length === 4) return BADGE_FONT_SIZES[1];
  return BADGE_FONT_SIZES[2];
};

export const coinBadge = (pairOrSymbol: string): CoinBadgeStyle => {
  const symbol = baseSymbol(pairOrSymbol);
  const label = symbol.slice(0, MAX_BADGE_LABEL_LENGTH) || UNKNOWN_LABEL;
  const backgroundColor = coinColor(symbol);
  return {
    label,
    backgroundColor,
    textColor: mostReadable(backgroundColor, BADGE_TEXT_CANDIDATES),
    fontSize: badgeFontSize(label),
  };
};
