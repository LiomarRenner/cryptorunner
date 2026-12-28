import { describe, expect, it } from 'vitest';
import type { Holding } from '@/types/market';
import { MAX_ALLOCATION_SLICES, OTHER_SLICE_ID, computeAllocation, holdingValueUsd, sliceIndexFor, sortByValue, summarizeWallet } from '@/utils/wallet';

const holding = (id: string, amount: number, priceUsd: number, changePct = 0): Holding => ({
  id,
  symbol: id,
  amount,
  priceUsd,
  changePct,
});

describe('holdingValueUsd', () => {
  it('multiplies amount by price', () => {
    expect(holdingValueUsd(holding('BTC', 0.5, 60000))).toBe(30000);
  });
});

describe('sortByValue', () => {
  it('orders holdings by USD value, largest first', () => {
    const sorted = sortByValue([holding('A', 1, 10), holding('B', 2, 10), holding('C', 1, 50)]);
    expect(sorted.map(h => h.id)).toEqual(['C', 'B', 'A']);
  });

  it('keeps the input order for equal values', () => {
    const sorted = sortByValue([holding('A', 1, 10), holding('B', 2, 5), holding('C', 1, 20)]);
    expect(sorted.map(h => h.id)).toEqual(['C', 'A', 'B']);
  });

  it('does not change the input list', () => {
    const holdings = [holding('A', 1, 10), holding('B', 1, 20)];
    sortByValue(holdings);
    expect(holdings.map(h => h.id)).toEqual(['A', 'B']);
  });
});

describe('summarizeWallet', () => {
  it('sums the value of every holding', () => {
    const summary = summarizeWallet([holding('A', 2, 50), holding('B', 1, 100)]);
    expect(summary.totalBalanceUsd).toBe(200);
  });

  it('returns the holdings sorted by value, largest first', () => {
    const summary = summarizeWallet([holding('A', 1, 10), holding('B', 1, 30), holding('C', 1, 20)]);
    expect(summary.holdings.map(h => h.id)).toEqual(['B', 'C', 'A']);
  });

  it('weights the total change by each holding value before the change', () => {
    // A was 100 and is now 110 (+10%); B was 100 and is now 90 (-10%).
    const summary = summarizeWallet([holding('A', 1, 110, 10), holding('B', 1, 90, -10)]);
    expect(summary.totalBalanceUsd).toBe(200);
    expect(summary.totalChangePct).toBeCloseTo(0, 10);
  });

  it('matches a single holding change when there is only one holding', () => {
    expect(summarizeWallet([holding('A', 3, 20, 4.5)]).totalChangePct).toBeCloseTo(4.5, 10);
  });

  it('returns zeros for an empty wallet', () => {
    expect(summarizeWallet([])).toEqual({ holdings: [], totalBalanceUsd: 0, totalChangePct: 0 });
  });
});

describe('computeAllocation', () => {
  it('splits the total proportionally to each holding value', () => {
    const slices = computeAllocation([holding('A', 3, 100), holding('B', 1, 100)]);
    expect(slices).toEqual([
      { id: 'A', symbol: 'A', percent: 75 },
      { id: 'B', symbol: 'B', percent: 25 },
    ]);
  });

  it('sums to 100 within rounding for uneven splits', () => {
    const slices = computeAllocation([holding('A', 1, 1), holding('B', 1, 1), holding('C', 1, 1)]);
    const total = slices.reduce((sum, slice) => sum + slice.percent, 0);
    expect(total).toBeCloseTo(100, 10);
  });

  it('lists slices in the same order as the sorted holdings', () => {
    const slices = computeAllocation([holding('A', 1, 10), holding('B', 1, 30)]);
    expect(slices.map(slice => slice.id)).toEqual(['B', 'A']);
  });

  it('returns an empty list for an empty wallet', () => {
    expect(computeAllocation([])).toEqual([]);
  });

  it('returns no slices when the total value is zero', () => {
    expect(computeAllocation([holding('A', 0, 100), holding('B', 5, 0)])).toEqual([]);
  });

  it('gives no slice to a holding worth nothing', () => {
    const slices = computeAllocation([holding('A', 1, 10), holding('B', 0, 10)]);
    expect(slices.map(slice => slice.id)).toEqual(['A']);
  });

  it('groups the smallest holdings into one Other slice past the slice limit', () => {
    const holdings = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((id, i) => holding(id, 1, 70 - i * 10));
    const slices = computeAllocation(holdings);
    expect(slices).toHaveLength(MAX_ALLOCATION_SLICES);
    expect(slices.map(slice => slice.id)).toEqual(['A', 'B', 'C', 'D', OTHER_SLICE_ID]);
    // E, F and G are worth 30 + 20 + 10 of a 280 total.
    expect(slices[4].percent).toBeCloseTo((60 / 280) * 100, 10);
    expect(slices.reduce((sum, slice) => sum + slice.percent, 0)).toBeCloseTo(100, 10);
  });

  it('keeps every holding as its own slice up to the limit', () => {
    const holdings = ['A', 'B', 'C', 'D', 'E'].map(id => holding(id, 1, 10));
    expect(computeAllocation(holdings).map(slice => slice.id)).toEqual(['A', 'B', 'C', 'D', 'E']);
  });
});

describe('sliceIndexFor', () => {
  const slices = computeAllocation(['A', 'B', 'C', 'D', 'E', 'F'].map((id, i) => holding(id, 1, 60 - i * 10)));

  it('finds the slice of a holding that has its own slice', () => {
    expect(sliceIndexFor('C', slices)).toBe(2);
  });

  it('points a grouped holding to the Other slice', () => {
    expect(sliceIndexFor('F', slices)).toBe(slices.findIndex(slice => slice.id === OTHER_SLICE_ID));
  });

  it('returns -1 for a holding without a slice when nothing was grouped', () => {
    expect(sliceIndexFor('B', computeAllocation([holding('A', 1, 10), holding('B', 0, 10)]))).toBe(-1);
  });
});
