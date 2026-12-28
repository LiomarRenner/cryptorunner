import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo } from 'react-native';
import { buildTextStyles, type TextStyles } from '@/theme/text';

const TextStylesContext = createContext<TextStyles>(buildTextStyles(false));

// Reads the iOS Bold Text setting once for the whole app and shares the matching text styles.
export function TextStylesProvider({ children }: { children: ReactNode }) {
  const [boldText, setBoldText] = useState(false);

  useEffect(() => {
    let mounted = true;
    // A change event is newer than the first query, so the query must not overwrite it.
    let changed = false;
    // iOS only: React Native has no Bold Text API on Android, where this stays false.
    void AccessibilityInfo.isBoldTextEnabled().then(enabled => {
      if (mounted && !changed) setBoldText(enabled);
    });
    const subscription = AccessibilityInfo.addEventListener('boldTextChanged', enabled => {
      changed = true;
      setBoldText(enabled);
    });
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  const styles = useMemo(() => buildTextStyles(boldText), [boldText]);
  return <TextStylesContext.Provider value={styles}>{children}</TextStylesContext.Provider>;
}

export const useTextStyles = (): TextStyles => useContext(TextStylesContext);
