import { View, Text, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import CoinBadge from '@/components/CoinBadge'
import { themes } from '@/theme/themes'
import { formatPercent } from '@/utils/format'
import { useTextStyles } from '@/hooks/useTextStyles'

const { colors, spacing, shape } = themes;

// Numbers stay on one line at large font sizes and shrink instead of wrapping or clipping.
const FIT_ONE_LINE = { numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.5 } as const;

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
  const text = useTextStyles();
  return (
    <View style={styles.row}>
      <View style={styles.nameColumn}>
        <CoinBadge symbol={symbol} ringColor={badgeRingColor} />
        <View>
          <Text style={[text.value, styles.valueText]}>{title}</Text>
          {subtitle !== undefined && <Text style={[text.label, styles.headerText]}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.columnEnd}>
        <Text style={[text.value, styles.valueText]} {...FIT_ONE_LINE}>{value}</Text>
      </View>
      <View style={styles.columnEnd}>
        <View style={[styles.changeBadge, isNegative ? styles.changeBadgeNegative : styles.changeBadgePositive]}>
          <Text {...FIT_ONE_LINE} style={[text.value, styles.changeText, isNegative ? styles.changeTextNegative : styles.changeTextPositive]}>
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

export const AssetColumnsHeader = ({ labels }: AssetColumnsHeaderProps) => {
  const text = useTextStyles();
  return (
  <View style={styles.row}>
    <View style={styles.columnStart}>
      <Text style={[text.label, styles.headerText]}>{labels[0]}</Text>
    </View>
    <View style={styles.columnEnd}>
      <Text style={[text.label, styles.headerText]}>{labels[1]}</Text>
    </View>
    <View style={styles.columnEnd}>
      <Text style={[text.label, styles.headerText]}>{labels[2]}</Text>
    </View>
  </View>
  );
};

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
    color: colors.text_muted,
  },
  valueText: {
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

  },
  changeTextPositive: {
    color: colors.on_gain,
  },
  changeTextNegative: {
    color: colors.on_loss,
  },
});
