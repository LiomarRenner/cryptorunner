import { StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { coinBadge } from '@/utils/coin'

type CoinBadgeProps = {
  // A bare symbol ("BTC") or a trading pair ("BTC/USDT").
  symbol: string;
};

const BADGE_SIZE = 44;

// Round badge with the coin symbol on its brand color, readable without any image asset.
const CoinBadge = memo(({ symbol }: CoinBadgeProps) => {
  const badge = coinBadge(symbol);
  return (
    <View
      style={[styles.circle, { backgroundColor: badge.backgroundColor }]}
      // Decorative: the row next to it already names the coin, so screen readers skip it.
      accessibilityElementsHidden
      importantForAccessibility='no-hide-descendants'>
      <Text
        style={[styles.label, { color: badge.textColor, fontSize: badge.fontSize }]}
        numberOfLines={1}
        // The circle has a fixed size, so the label ignores the system font scale.
        allowFontScaling={false}>
        {badge.label}
      </Text>
    </View>
  );
});

export default CoinBadge;

const styles = StyleSheet.create({
  circle: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: '700',
  },
});
