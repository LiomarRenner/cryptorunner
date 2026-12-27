// Diameter of the round coin badge, in px.
export const BADGE_SIZE = 44;

// Longest label that still fits the badge at the smallest font size.
export const MAX_BADGE_LABEL_LENGTH = 5;

// Shown when the symbol is empty, e.g. a malformed pair like "/USDT".
const UNKNOWN_LABEL = '?';

// Longer symbols get a smaller font so they fit inside the round badge.
const BADGE_FONT_SIZES = [13, 11, 10] as const;

export type CoinBadgeLabel = {
  label: string;
  fontSize: number;
};

// "BTC/USDT" or "BTC-USDT" -> "BTC"; a bare symbol is returned as is.
export const baseSymbol = (pairOrSymbol: string): string =>
  pairOrSymbol.split(/[/-]/)[0].trim().toUpperCase();

const badgeFontSize = (label: string): number => {
  if (label.length <= 3) return BADGE_FONT_SIZES[0];
  if (label.length === 4) return BADGE_FONT_SIZES[1];
  return BADGE_FONT_SIZES[2];
};

export const coinBadge = (pairOrSymbol: string): CoinBadgeLabel => {
  const label = baseSymbol(pairOrSymbol).slice(0, MAX_BADGE_LABEL_LENGTH) || UNKNOWN_LABEL;
  return { label, fontSize: badgeFontSize(label) };
};
