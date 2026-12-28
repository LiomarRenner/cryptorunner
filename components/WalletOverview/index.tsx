import { View, Text, StyleSheet } from 'react-native'
import React, { useCallback } from 'react'
import { FlashList, ListRenderItem } from '@shopify/flash-list'
import AssetRow, { AssetColumnsHeader, AssetSeparator } from '@/components/AssetRow'
import type { AllocationSlice, Holding, WalletSummary } from '@/types/market'
import { seriesColor, themes } from '@/theme/themes'
import { formatAmount, formatPercent, formatShare, formatUsd } from '@/utils/format'
import { holdingValueUsd, sliceIndexFor } from '@/utils/wallet'
import { useTextStyles } from '@/hooks/useTextStyles'
import { fitOneLine } from '@/theme/text'

const { colors, spacing, shape } = themes;

const ESTIMATED_ROW_HEIGHT = 60;
const ALLOCATION_BAR_HEIGHT = 8;
const LEGEND_DOT_SIZE = 8;
// Gap in the screen color between slices, so each slice reads against the background.
const SLICE_GAP = 2;
// Leaves room so the last row is not hidden behind the floating tab bar.
const LIST_FOOTER_HEIGHT = 72;

type WalletOverviewProps = {
  summary: WalletSummary;
  allocation: AllocationSlice[];
};

export default function WalletOverview({ summary, allocation }: WalletOverviewProps) {
  const isNegative = summary.totalChangePct < 0;
  const text = useTextStyles();

  const renderItem: ListRenderItem<Holding> = useCallback(
    ({ item }) => {
      const sliceIndex = sliceIndexFor(item.id, allocation);
      return (
        <AssetRow
          symbol={item.symbol}
          title={item.symbol}
          subtitle={formatAmount(item.amount)}
          value={formatUsd(holdingValueUsd(item))}
          changePct={item.changePct}
          badgeRingColor={sliceIndex >= 0 ? seriesColor(sliceIndex) : undefined}
        />
      );
    },
    [allocation]
  );

  return (
    <View style={styles.container}>
      <View style={styles.balance}>
        <Text style={[text.label, styles.mutedText]}>Total balance</Text>
        <View style={styles.balanceRow}>
          <Text style={[text.balance, styles.balanceValue]} {...fitOneLine}>{formatUsd(summary.totalBalanceUsd)}</Text>
          <Text {...fitOneLine} style={[text.valueStrong, isNegative ? styles.lossText : styles.gainText]}>
            {formatPercent(summary.totalChangePct)}
          </Text>
        </View>
      </View>

      <View style={[styles.allocationBar, allocation.length === 0 && styles.allocationBarEmpty]}>
        {allocation.map((slice, index) => (
          <View key={slice.id} style={[styles.slice, { flex: slice.percent, backgroundColor: seriesColor(index) }]} />
        ))}
      </View>

      <View style={styles.legend}>
        {allocation.map((slice, index) => (
          <View key={slice.id} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: seriesColor(index) }]} />
            <Text style={[text.label, styles.mutedText]}>
              {slice.symbol} {formatShare(slice.percent)}
            </Text>
          </View>
        ))}
      </View>

      <AssetColumnsHeader labels={['Asset / Amount', 'Value', 'Change']} />

      <FlashList
        data={summary.holdings}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        estimatedItemSize={ESTIMATED_ROW_HEIGHT}
        ItemSeparatorComponent={AssetSeparator}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={<View style={styles.listFooter} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing.s16,
  },
  balance: {
    gap: spacing.s4,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.s8,
  },
  balanceValue: {
    flexShrink: 1,
    color: colors.white,
  },
  gainText: {
    color: colors.gain,
  },
  lossText: {
    color: colors.loss,
  },
  mutedText: {
    color: colors.text_muted,
  },
  allocationBar: {
    flexDirection: 'row',
    height: ALLOCATION_BAR_HEIGHT,
    columnGap: SLICE_GAP,
    borderRadius: shape.pill,
    overflow: 'hidden',
  },
  // Keeps a tiny holding visible as a sliver instead of vanishing next to the gaps.
  slice: {
    minWidth: SLICE_GAP,
  },
  allocationBarEmpty: {
    backgroundColor: colors.divider,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.s16,
    rowGap: spacing.s8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s4,
  },
  legendDot: {
    width: LEGEND_DOT_SIZE,
    height: LEGEND_DOT_SIZE,
    borderRadius: LEGEND_DOT_SIZE / 2,
  },
  listContent: {
    paddingBottom: spacing.s24,
  },
  listFooter: {
    height: LIST_FOOTER_HEIGHT,
  },
});
