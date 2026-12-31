import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import BoldText from '@/modules/bold-text';
import { boldTextSource } from '@/theme/bold-text';
import { buildTextStyles, type TextStyles } from '@/theme/text';

const SOURCE = boldTextSource(Platform.OS, BoldText !== null);
// Upper bound for the first iOS answer, so a slow or missing reply never keeps the screen blank.
const BOLD_TEXT_TIMEOUT_MS = 1000;

// The Android module answers synchronously; iOS answers through a promise, so it starts unknown.
const initialBoldText = (): boolean | null => {
  if (SOURCE === 'accessibility-info') return null;
  if (SOURCE === 'native-module' && BoldText) return BoldText.isEnabled();
  return false;
};

const TextStylesContext = createContext<TextStyles>(buildTextStyles(false));

// Reads the Bold Text setting once for the whole app and shares the matching text styles.
export function TextStylesProvider({ children }: { children: ReactNode }) {
  // null until the first iOS answer, so users with Bold Text never see a lighter first frame.
  const [boldText, setBoldText] = useState<boolean | null>(initialBoldText);

  useEffect(() => {
    if (SOURCE === 'native-module' && BoldText) {
      const subscription = BoldText.addListener('onChange', event => setBoldText(event.enabled));
      return () => subscription.remove();
    }
    if (SOURCE !== 'accessibility-info') return;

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
