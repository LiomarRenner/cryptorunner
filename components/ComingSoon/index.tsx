import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { themes } from '@/theme/themes'
import { useTextStyles } from '@/hooks/useTextStyles'

const { colors, spacing, shape } = themes;

type ComingSoonProps = {
  title: string;
  description: string;
};

// Placeholder for tabs whose content is not built yet.
export default function ComingSoon({ title, description }: ComingSoonProps) {
  const text = useTextStyles();
  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={[text.labelStrong, styles.badgeText]}>Coming soon</Text>
      </View>
      <Text style={[text.title, styles.title]}>{title}</Text>
      <Text style={[text.body, styles.description]}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.s12,
    paddingHorizontal: spacing.s32,
  },
  badge: {
    backgroundColor: colors.on_primary,
    borderRadius: shape.pill,
    paddingHorizontal: spacing.s12,
    paddingVertical: spacing.s4,
  },
  badgeText: {
    color: colors.primary_green,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.on_primary,
  },
  description: {
    color: colors.on_primary,
    textAlign: 'center',
  },
});
