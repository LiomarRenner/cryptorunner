import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import { buildTextStyles, type TextStyles } from '@/theme/text';

const TextStylesContext = createContext<TextStyles>(buildTextStyles(Platform.OS, false));

// Reads the iOS Bold Text setting once for the whole app and shares the matching text styles.
export function TextStylesProvider({ children }: { children: ReactNode }) {
  const [boldText, setBoldText] = useState(false);

  useEffect(() => {
    let mounted = true;
    // Always false on Android, where the setting does not exist.
    void AccessibilityInfo.isBoldTextEnabled().then(enabled => {
      if (mounted) setBoldText(enabled);
    });
    const subscription = AccessibilityInfo.addEventListener('boldTextChanged', setBoldText);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  const styles = useMemo(() => buildTextStyles(Platform.OS, boldText), [boldText]);
  return <TextStylesContext.Provider value={styles}>{children}</TextStylesContext.Provider>;
}

export const useTextStyles = (): TextStyles => useContext(TextStylesContext);
