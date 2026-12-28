import { Platform, StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { BADGE_SIZE, coinBadge } from '@/utils/coin'
import { themes } from '@/theme/themes'
import { fontFamilyFor } from '@/theme/fonts'

const { colors } = themes;

// Drawn inside the fixed-size circle, so a ring does not change the row layout.
const RING_WIDTH = 2;

type CoinBadgeProps = {
  // A bare symbol ("BTC") or a trading pair ("BTC/USDT").
  symbol: string;
  // Optional ring that ties the badge to its allocation slice in the Wallet.
  ringColor?: string;
};

// Round badge with the coin symbol in the neutral theme style, readable without any image asset.
const CoinBadge = memo(({ symbol, ringColor }: CoinBadgeProps) => {
  const badge = coinBadge(symbol);
  return (
    <View
      style={[styles.circle, ringColor !== undefined && { borderWidth: RING_WIDTH, borderColor: ringColor }]}
      // Decorative: the row next to it already names the coin, so screen readers skip it.
      accessibilityElementsHidden
      importantForAccessibility='no-hide-descendants'>
      <Text
        style={[styles.label, { fontSize: badge.fontSize }]}
        numberOfLines={1}
        // The circle has a fixed size, so the label ignores the system font scale.
        allowFontScaling={false}>
        {badge.label}
      </Text>
    </View>
  );
});
CoinBadge.displayName = 'CoinBadge';

export default CoinBadge;

const styles = StyleSheet.create({
  circle: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.coin_badge,
  },
  label: {
    color: colors.on_coin_badge,
    // Already the boldest weight, so the Bold Text setting has nothing to add.
    fontFamily: fontFamilyFor(700, Platform.OS),
  },
});
