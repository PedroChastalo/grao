import { darkColors } from './palette';
import { fontFamily, fontSize, fontWeight, radius, shadow, spacing } from './tokens';

export type Theme = {
  mode: 'dark';
  colors: typeof darkColors;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  fontFamily: typeof fontFamily;
  fontWeight: typeof fontWeight;
  shadow: typeof shadow;
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColors,
  spacing,
  radius,
  fontSize,
  fontFamily,
  fontWeight,
  shadow,
};

export * from './palette';
export * from './tokens';
