// Where the app reads the Bold Text setting: React Native's AccessibilityInfo on iOS,
// the local bold-text module on Android (absent in Expo Go), nowhere else.
export type BoldTextSource = 'accessibility-info' | 'native-module' | 'none';

export const boldTextSource = (os: string, hasNativeModule: boolean): BoldTextSource => {
  if (os === 'ios') return 'accessibility-info';
  if (os === 'android' && hasNativeModule) return 'native-module';
  return 'none';
};
