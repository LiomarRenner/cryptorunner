import { mostReadable } from '@/utils/contrast';

// Approximate brand colors. XRP and XLM use their lighter historical blues so the
// badge stays visible on the near-black screen background.
const COIN_COLORS: Record<string, string> = {
  BTC: '#F7931A',
  ETH: '#627EEA',
  DOGE: '#C2A633',
  LTC: '#345D9D',
  XRP: '#346AA9',
  ADA: '#0033AD',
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
export const FALLBACK_COIN_COLOR = '#888888';

const BADGE_TEXT_CANDIDATES = ['#000000', '#FFFFFF'] as const;

// Longer symbols get a smaller font so they fit inside the round badge.
const BADGE_FONT_SIZES = [13, 11, 9] as const;

export type CoinBadgeStyle = {
  label: string;
  backgroundColor: string;
  textColor: string;
  fontSize: number;
};

// "BTC/USDT" -> "BTC"; a bare symbol is returned as is.
export const baseSymbol = (pairOrSymbol: string): string =>
  pairOrSymbol.split('/')[0].trim().toUpperCase();

export const coinColor = (symbol: string): string =>
  COIN_COLORS[baseSymbol(symbol)] ?? FALLBACK_COIN_COLOR;

export const knownCoinSymbols = (): string[] => Object.keys(COIN_COLORS);

const badgeFontSize = (label: string): number => {
  if (label.length <= 3) return BADGE_FONT_SIZES[0];
  if (label.length === 4) return BADGE_FONT_SIZES[1];
  return BADGE_FONT_SIZES[2];
};

export const coinBadge = (pairOrSymbol: string): CoinBadgeStyle => {
  const label = baseSymbol(pairOrSymbol);
  const backgroundColor = coinColor(label);
  return {
    label,
    backgroundColor,
    textColor: mostReadable(backgroundColor, BADGE_TEXT_CANDIDATES),
    fontSize: badgeFontSize(label),
  };
};
