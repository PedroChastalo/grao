// Paleta quente inspirada na referência do Coffee Shop: caramelo, creme e grafite.

const brand = {
  caramel: '#C67C4E',
  caramelDark: '#A95F35',
  caramelSoft: '#F3E2D6',
  cream: '#F9F2ED',
  espresso: '#313131',
  bean: '#171717',
  gold: '#F6C768',
};

const status = {
  success: '#4C8A52',
  danger: '#C5553D',
  warning: '#E0A458',
};

export const darkColors = {
  background: brand.bean,
  surface: '#171311',
  surfaceMuted: '#211A16',
  border: '#2E2520',
  text: '#F5EFE9',
  textMuted: '#B8ABA0',
  textInverse: brand.espresso,
  primary: '#D99163',
  primaryDark: brand.caramel,
  primarySoft: '#38271E',
  onPrimary: '#10140F',
  accent: brand.caramel,
  star: brand.gold,
  ...status,
};

export type AppColors = typeof darkColors;
export { brand };
