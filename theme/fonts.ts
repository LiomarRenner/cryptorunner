// Space Grotesk ships as one static file per weight (SDK 53 has no variable fonts),
// so each weight is its own font family and fontWeight is never set on text.
export type FontWeight = 400 | 500 | 700;

// Android registers an embedded font under its file name; iOS under its PostScript name.
const ANDROID_FAMILIES: Record<FontWeight, string> = {
  400: 'SpaceGrotesk_400Regular',
  500: 'SpaceGrotesk_500Medium',
  700: 'SpaceGrotesk_700Bold',
};

const IOS_FAMILIES: Record<FontWeight, string> = {
  400: 'SpaceGrotesk-Regular',
  500: 'SpaceGrotesk-Medium',
  700: 'SpaceGrotesk-Bold',
};

// The iOS Bold Text setting only thickens system fonts, so custom text steps up one weight.
export const boldTextWeight = (weight: FontWeight): FontWeight => (weight === 400 ? 500 : 700);

export const fontFamilyFor = (weight: FontWeight, os: string, boldText = false): string => {
  const resolved = boldText ? boldTextWeight(weight) : weight;
  return os === 'ios' ? IOS_FAMILIES[resolved] : ANDROID_FAMILIES[resolved];
};
