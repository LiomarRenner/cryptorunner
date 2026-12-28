// Space Grotesk ships as one static file per weight (SDK 53 has no variable fonts),
// so each weight is its own font family and fontWeight is never set on text.
export type FontWeight = 400 | 500 | 700;

// The names the root layout registers with useFonts; the same on iOS, Android and web.
const FAMILIES: Record<FontWeight, string> = {
  400: 'SpaceGrotesk_400Regular',
  500: 'SpaceGrotesk_500Medium',
  700: 'SpaceGrotesk_700Bold',
};

// The iOS Bold Text setting only thickens system fonts, so custom text steps up one weight.
export const boldTextWeight = (weight: FontWeight): FontWeight => (weight === 400 ? 500 : 700);

export const fontFamilyFor = (weight: FontWeight, boldText = false): string =>
  FAMILIES[boldText ? boldTextWeight(weight) : weight];
