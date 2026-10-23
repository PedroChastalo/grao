import { useColorScheme } from 'react-native';

import { useThemeStore } from '@/stores/theme.store';
import { getTheme, Theme, ThemeMode } from '@/theme';

// Resolve a preferencia do usuario (light/dark/system) no tema efetivo.
export function useResolvedMode(): ThemeMode {
  const preference = useThemeStore((s) => s.preference);
  const system = useColorScheme();
  if (preference === 'system') return system === 'dark' ? 'dark' : 'light';
  return preference;
}

export function useTheme(): Theme {
  const mode = useResolvedMode();
  return getTheme(mode);
}
