import { View, Text, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import CoinBadge from '@/components/CoinBadge'
import { themes } from '@/theme/themes'
import { formatPercent } from '@/utils/format'

const { colors, spacing, fontSize, shape } = themes;

type AssetRowProps = {
  // Coin symbol or trading pair shown in the badge, e.g. "BTC" or "BTC/USDT".
  symbol: string;
  title: string;
  subtitle?: string;
  value: string;
  changePct: number;
  // Ring around the badge in the color of the holding's allocation slice.
  badgeRingColor?: string;
};

// Shared three-column row (name, value, change badge) used by every asset list.
const AssetRow = memo(({ symbol, title, subtitle, value, changePct, badgeRingColor }: AssetRowProps) => {
  const isNegative = changePct < 0;
  return (
    <View style={styles.row}>
      <View style={styles.nameColumn}>
        <CoinBadge symbol={symbol} ringColor={badgeRingColor} />
        <View>
          <Text style={styles.valueText}>{title}</Text>
          {subtitle !== undefined && <Text style={styles.headerText}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.columnEnd}>
        <Text style={styles.valueText}>{value}</Text>
      </View>
      <View style={styles.columnEnd}>
        <View style={[styles.changeBadge, isNegative ? styles.changeBadgeNegative : styles.changeBadgePositive]}>
          <Text style={[styles.changeText, isNegative ? styles.changeTextNegative : styles.changeTextPositive]}>
            {formatPercent(changePct)}
          </Text>
        </View>
      </View>
    </View>
  );
});
AssetRow.displayName = 'AssetRow';

export default AssetRow;

type AssetColumnsHeaderProps = {
  labels: [string, string, string];
};

export const AssetColumnsHeader = ({ labels }: AssetColumnsHeaderProps) => (
  <View style={styles.row}>
    <View style={styles.columnStart}>
      <Text style={styles.headerText}>{labels[0]}</Text>
    </View>
    <View style={styles.columnEnd}>
      <Text style={styles.headerText}>{labels[1]}</Text>
    </View>
    <View style={styles.columnEnd}>
      <Text style={styles.headerText}>{labels[2]}</Text>
    </View>
  </View>
);

export const AssetSeparator = memo(() => <View style={styles.separator} />);
AssetSeparator.displayName = 'AssetSeparator';

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  columnStart: {
    flex: 1,
    alignItems: 'flex-start',
  },
  columnEnd: {
    flex: 1,
    alignItems: 'flex-end',
  },
  nameColumn: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    gap: spacing.s8,
  },
  headerText: {
    fontSize: fontSize.sm,
    fontWeight: '400',
    color: colors.text_muted,
  },
  valueText: {
    fontSize: fontSize.sm,
    fontWeight: '400',
    color: colors.white,
  },
  separator: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.s16,
  },
  changeBadge: {
    alignItems: 'center',
    borderRadius: shape.pill,
    paddingVertical: spacing.s8,
    paddingHorizontal: spacing.s12,
  },
  changeBadgePositive: {
    backgroundColor: colors.gain,
  },
  changeBadgeNegative: {
    backgroundColor: colors.loss,
  },
  changeText: {
    fontSize: fontSize.sm,
    fontWeight: '400',
  },
  changeTextPositive: {
    color: colors.on_gain,
  },
  changeTextNegative: {
    color: colors.on_loss,
  },
});
