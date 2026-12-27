import type { AllocationSlice, Holding, WalletSummary } from '@/types/market';

export const holdingValueUsd = (holding: Holding): number => holding.amount * holding.priceUsd;

// Largest USD value first; ties keep their input order (Array#sort is stable).
export const sortByValue = (holdings: Holding[]): Holding[] =>
  [...holdings].sort((a, b) => holdingValueUsd(b) - holdingValueUsd(a));

// The portfolio change compares the current total against what each holding
// was worth before its own change was applied.
export const summarizeWallet = (holdings: Holding[]): WalletSummary => {
  let totalBalanceUsd = 0;
  let previousBalanceUsd = 0;

  for (const holding of holdings) {
    const value = holdingValueUsd(holding);
    totalBalanceUsd += value;
    previousBalanceUsd += value / (1 + holding.changePct / 100);
  }

  const totalChangePct =
    previousBalanceUsd > 0 ? ((totalBalanceUsd - previousBalanceUsd) / previousBalanceUsd) * 100 : 0;

  return { holdings: sortByValue(holdings), totalBalanceUsd, totalChangePct };
};

// One slice per series color; past that, the smallest holdings share an "Other" slice.
export const MAX_ALLOCATION_SLICES = 5;
export const OTHER_SLICE_ID = 'other';

export const computeAllocation = (holdings: Holding[]): AllocationSlice[] => {
  const total = holdings.reduce((sum, holding) => sum + holdingValueUsd(holding), 0);
  const share = (value: number) => (total > 0 ? (value / total) * 100 : 0);

  const slices = sortByValue(holdings).map(holding => ({
    id: holding.id,
    symbol: holding.symbol,
    percent: share(holdingValueUsd(holding)),
  }));
  if (slices.length <= MAX_ALLOCATION_SLICES) return slices;

  const kept = slices.slice(0, MAX_ALLOCATION_SLICES - 1);
  const rest = slices.slice(MAX_ALLOCATION_SLICES - 1);
  const other = {
    id: OTHER_SLICE_ID,
    symbol: 'Other',
    percent: rest.reduce((sum, slice) => sum + slice.percent, 0),
  };
  return [...kept, other];
};

// Index of the slice that holds this holding: its own slice, or the Other slice when it was grouped.
export const sliceIndexFor = (holdingId: string, slices: AllocationSlice[]): number => {
  const own = slices.findIndex(slice => slice.id === holdingId);
  if (own >= 0) return own;
  const other = slices.findIndex(slice => slice.id === OTHER_SLICE_ID);
  return other >= 0 ? other : 0;
};
