import { View, Text, ActivityIndicator, Pressable, StyleSheet } from 'react-native'
import React, { ReactNode } from 'react'
import type { LoadStatus } from '@/types/load-status'
import { themes } from '@/theme/themes'
import { useTextStyles } from '@/hooks/useTextStyles'

const { colors, spacing, shape } = themes;

type LoadStateProps = {
  status: LoadStatus;
  errorMessage: string;
  onRetry: () => void;
  children: ReactNode;
};

// Renders the loading / error + retry / content states for async data.
export default function LoadState({ status, errorMessage, onRetry, children }: LoadStateProps) {
  const text = useTextStyles();
  if (status === 'loading') {
    return <ActivityIndicator color={colors.primary_green} />;
  }

  if (status === 'error') {
    return (
      <View style={styles.errorState}>
        <Text style={[text.label, styles.errorText]}>{errorMessage}</Text>
        <Pressable onPress={onRetry} style={styles.retryButton}>
          <Text style={[text.labelStrong, styles.retryText]}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  errorState: {
    alignItems: 'center',
    gap: spacing.s16,
  },
  errorText: {
    color: colors.text_muted,
  },
  retryButton: {
    backgroundColor: colors.primary_green,
    borderRadius: shape.pill,
    paddingVertical: spacing.s8,
    paddingHorizontal: spacing.s16,
  },
  retryText: {
    color: colors.on_primary,
  },
});
