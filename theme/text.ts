import type { TextStyle } from 'react-native';
import { fontFamilyFor, type FontWeight } from '@/theme/fonts';
import { themes } from '@/theme/themes';

const { fontSize } = themes;

type TextVariant = {
  fontSize: number;
  weight: FontWeight;
  // Digits of equal width, so prices and percentages line up in columns.
  tabular?: boolean;
};

// Every text in the app uses one of these; components add only color and layout.
const variants = {
  label: { fontSize: fontSize.sm, weight: 400 },
  labelStrong: { fontSize: fontSize.sm, weight: 500 },
  body: { fontSize: fontSize.md, weight: 400 },
  bodyStrong: { fontSize: fontSize.md, weight: 500 },
  title: { fontSize: fontSize.xl, weight: 700 },
  value: { fontSize: fontSize.sm, weight: 400, tabular: true },
  valueStrong: { fontSize: fontSize.sm, weight: 500, tabular: true },
  balance: { fontSize: fontSize.xl, weight: 700, tabular: true },
} satisfies Record<string, TextVariant>;

export type TextStyleName = keyof typeof variants;
export type TextStyles = Record<TextStyleName, TextStyle>;

export const buildTextStyles = (os: string, boldText: boolean): TextStyles => {
  const styles = {} as TextStyles;
  for (const [name, variant] of Object.entries(variants) as [TextStyleName, TextVariant][]) {
    styles[name] = {
      fontFamily: fontFamilyFor(variant.weight, os, boldText),
      fontSize: variant.fontSize,
      ...(variant.tabular ? { fontVariant: ['tabular-nums'] } : {}),
    };
  }
  return styles;
};
