import { describe, expect, it } from 'vitest';
import { MAX_BADGE_LABEL_LENGTH, baseSymbol, coinBadge } from '@/utils/coin';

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

  it('cuts long symbols to the longest label that fits', () => {
    expect(coinBadge('1000PEPE/USDT').label).toBe('1000PEPE'.slice(0, MAX_BADGE_LABEL_LENGTH));
    expect(coinBadge('MATIC').label).toBe('MATIC');
  });

  it('shows a placeholder for an empty symbol', () => {
    expect(coinBadge('/USDT').label).toBe('?');
    expect(coinBadge('').label).toBe('?');
  });
});
