// Paleta do Grão — identidade autoral (creme + espresso + verde-sálvia).
// Onboarding usa o tema escuro; o restante do app usa o tema claro.

const brand = {
  // Verde-sálvia (accent principal)
  sage: '#5B7553',
  sageDark: '#475C41',
  sageSoft: '#E7EDE4',
  // Tons quentes de apoio
  honey: '#D08A3E',
  gold: '#E6A93C',
  // Grão / espresso
  espresso: '#2B1D16',
  bean: '#0D0B0A',
};

const status = {
  success: '#4C8A52',
  danger: '#C5553D',
  warning: '#E0A458',
};

export const lightColors = {
  background: '#F4EFE9',
  surface: '#FFFFFF',
  surfaceMuted: '#F0E9E1',
  border: '#E7DED5',
  text: brand.espresso,
  textMuted: '#8A7D72',
  textInverse: '#FFFFFF',
  primary: brand.sage,
  primaryDark: brand.sageDark,
  primarySoft: brand.sageSoft,
  onPrimary: '#FFFFFF',
  accent: brand.honey,
  star: brand.gold,
  ...status,
};

export const darkColors: typeof lightColors = {
  background: brand.bean,
  surface: '#171311',
  surfaceMuted: '#211A16',
  border: '#2E2520',
  text: '#F5EFE9',
  textMuted: '#B8ABA0',
  textInverse: brand.espresso,
  primary: '#7E9A74',
  primaryDark: brand.sage,
  primarySoft: '#2A3326',
  onPrimary: '#10140F',
  accent: brand.honey,
  star: brand.gold,
  ...status,
};

export type AppColors = typeof lightColors;
export { brand };
