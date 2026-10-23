import { AppColors, darkColors, lightColors } from './palette';
import { fontFamily, fontSize, fontWeight, radius, shadow, spacing } from './tokens';

export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: AppColors;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  fontFamily: typeof fontFamily;
  fontWeight: typeof fontWeight;
  shadow: typeof shadow;
};

const base = { spacing, radius, fontSize, fontFamily, fontWeight, shadow };

export const lightTheme: Theme = { mode: 'light', colors: lightColors, ...base };
export const darkTheme: Theme = { mode: 'dark', colors: darkColors, ...base };

export function getTheme(mode: ThemeMode): Theme {
  return mode === 'dark' ? darkTheme : lightTheme;
}

export * from './palette';
export * from './tokens';
