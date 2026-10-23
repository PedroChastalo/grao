import { StyleSheet, View } from 'react-native';

import { AppText, Button, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { ThemePreference, useThemeStore } from '@/stores/theme.store';

const OPTIONS: { label: string; value: ThemePreference }[] = [
  { label: 'Claro', value: 'light' },
  { label: 'Escuro', value: 'dark' },
  { label: 'Sistema', value: 'system' },
];

export function ProfileScreen() {
  const theme = useTheme();
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);

  return (
    <Screen>
      <View style={{ gap: 8 }}>
        <AppText variant="heading" weight="bold">
          Perfil
        </AppText>
        <AppText variant="body" muted>
          Preferências salvas localmente (AsyncStorage).
        </AppText>
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle" weight="bold">
          Tema do app
        </AppText>
        <View style={styles.options}>
          {OPTIONS.map((opt) => (
            <Button
              key={opt.value}
              title={opt.label}
              variant={preference === opt.value ? 'primary' : 'secondary'}
              style={styles.option}
              onPress={() => setPreference(opt.value)}
            />
          ))}
        </View>
        <AppText variant="caption" muted>
          Tema atual: {theme.mode === 'dark' ? 'escuro' : 'claro'}
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 32, gap: 12 },
  options: { flexDirection: 'row', gap: 8 },
  option: { flex: 1, height: 48, paddingHorizontal: 8 },
});
