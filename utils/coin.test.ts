import { describe, expect, it } from 'vitest';
import { FALLBACK_COIN_COLOR, MAX_BADGE_LABEL_LENGTH, baseSymbol, coinBadge, coinColor, knownCoinSymbols } from '@/utils/coin';
import { themes } from '@/theme/themes';
import { AA_NORMAL_TEXT, contrastRatio } from '@/utils/contrast';

// WCAG 1.4.11 minimum for user interface shapes against their surroundings.
const NON_TEXT_MIN = 3;

describe('baseSymbol', () => {
  it('takes the base currency of a trading pair', () => {
    expect(baseSymbol('BTC/USDT')).toBe('BTC');
    expect(baseSymbol('MATIC/USDT')).toBe('MATIC');
    expect(baseSymbol('ETH-USDT')).toBe('ETH');
  });

  it('keeps a bare symbol and normalizes case and spaces', () => {
    expect(baseSymbol('eth')).toBe('ETH');
    expect(baseSymbol(' sol ')).toBe('SOL');
  });

  it('returns an empty string when there is no base part', () => {
    expect(baseSymbol('')).toBe('');
    expect(baseSymbol('-USDT')).toBe('');
  });
});

describe('coinColor', () => {
  it('gives a known coin its own color', () => {
    expect(coinColor('ETH/USDT')).toBe(coinColor('ETH'));
    expect(coinColor('ETH')).not.toBe(FALLBACK_COIN_COLOR);
  });

  it('falls back to a neutral gray for an unknown symbol', () => {
    expect(coinColor('NOPE')).toBe(FALLBACK_COIN_COLOR);
    expect(coinColor('')).toBe(FALLBACK_COIN_COLOR);
  });
});

describe('coinBadge', () => {
  it('labels the badge with the base symbol', () => {
    expect(coinBadge('DOGE/USDT').label).toBe('DOGE');
  });

  it('shrinks the font as the symbol gets longer', () => {
    const three = coinBadge('BTC').fontSize;
    const four = coinBadge('DOGE').fontSize;
    const five = coinBadge('MATIC').fontSize;
    expect(three).toBeGreaterThan(four);
    expect(four).toBeGreaterThan(five);
    expect(coinBadge('1000PEPE').fontSize).toBe(five);
    expect(coinBadge('X').fontSize).toBe(three);
    expect(coinBadge('OP').fontSize).toBe(three);
  });

  it('meets WCAG AA for every known coin and the fallback', () => {
    for (const symbol of [...knownCoinSymbols(), 'NOPE']) {
      const { textColor, backgroundColor } = coinBadge(symbol);
      expect(contrastRatio(textColor, backgroundColor), symbol).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
    }
  });

  it('cuts long symbols to the longest label that fits', () => {
    expect(coinBadge('1000PEPE/USDT').label).toBe('1000PEPE'.slice(0, MAX_BADGE_LABEL_LENGTH));
    expect(coinBadge('MATIC').label).toBe('MATIC');
  });

  it('shows a placeholder for an empty symbol', () => {
    expect(coinBadge('/USDT').label).toBe('?');
    expect(coinBadge('').label).toBe('?');
  });

  it('keeps every badge visible on the screen background', () => {
    for (const symbol of [...knownCoinSymbols(), 'NOPE']) {
      expect(contrastRatio(coinColor(symbol), themes.colors.deep_black), symbol).toBeGreaterThanOrEqual(NON_TEXT_MIN);
    }
  });
});
