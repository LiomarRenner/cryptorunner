import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import { buildTextStyles, type TextStyles } from '@/theme/text';

// Bold Text is an iOS setting; React Native has no API for it on Android or web.
const READS_BOLD_TEXT = Platform.OS === 'ios';
// Upper bound for the first answer, so a slow or missing reply never keeps the screen blank.
const BOLD_TEXT_TIMEOUT_MS = 1000;

const TextStylesContext = createContext<TextStyles>(buildTextStyles(false));

// Reads the iOS Bold Text setting once for the whole app and shares the matching text styles.
export function TextStylesProvider({ children }: { children: ReactNode }) {
  // null until the first answer on iOS, so users with Bold Text never see a lighter first frame.
  const [boldText, setBoldText] = useState<boolean | null>(READS_BOLD_TEXT ? null : false);

  useEffect(() => {
    if (!READS_BOLD_TEXT) return;
    let mounted = true;
    // A change event is newer than the first query, so the query must not overwrite it.
    let changed = false;
    const answer = (enabled: boolean) => {
      if (mounted && !changed) setBoldText(current => current ?? enabled);
    };
    const timeout = setTimeout(() => answer(false), BOLD_TEXT_TIMEOUT_MS);
    AccessibilityInfo.isBoldTextEnabled().then(
      enabled => answer(enabled),
      () => answer(false),
    );
    const subscription = AccessibilityInfo.addEventListener('boldTextChanged', enabled => {
      changed = true;
      setBoldText(enabled);
    });
    return () => {
      mounted = false;
      clearTimeout(timeout);
      subscription.remove();
    };
  }, []);

  const styles = useMemo(() => buildTextStyles(boldText ?? false), [boldText]);
  if (boldText === null) return null;
  return <TextStylesContext.Provider value={styles}>{children}</TextStylesContext.Provider>;
}

export const useTextStyles = (): TextStyles => useContext(TextStylesContext);
