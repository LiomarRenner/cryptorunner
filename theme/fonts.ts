// Space Grotesk ships as one static file per weight (SDK 53 has no variable fonts),
// so each weight is its own font family and fontWeight is never set on text.
// 600 only serves the Bold Text step, so 500 and 700 stay distinct when it is on.
export type FontWeight = 400 | 500 | 600 | 700;

// The names the root layout registers with useFonts; the same on iOS, Android and web.
const FAMILIES: Record<FontWeight, string> = {
  400: 'SpaceGrotesk_400Regular',
  500: 'SpaceGrotesk_500Medium',
  600: 'SpaceGrotesk_600SemiBold',
  700: 'SpaceGrotesk_700Bold',
};

// Bold Text (iOS, Android 12+) only thickens system fonts, so custom text steps up one weight.
const BOLD_TEXT_STEP: Record<FontWeight, FontWeight> = { 400: 500, 500: 600, 600: 700, 700: 700 };

export const boldTextWeight = (weight: FontWeight): FontWeight => BOLD_TEXT_STEP[weight];

export const fontFamilyFor = (weight: FontWeight, boldText = false): string =>
  FAMILIES[boldText ? boldTextWeight(weight) : weight];
