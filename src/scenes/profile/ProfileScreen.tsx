import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Screen } from '@/components/ui';
import { useLoyaltyCount } from '@/hooks/orders';
import { useTheme } from '@/hooks/useTheme';
import { ThemePreference, useThemeStore } from '@/stores/theme.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const OPTIONS: { label: string; value: ThemePreference }[] = [
  { label: 'Claro', value: 'light' },
  { label: 'Escuro', value: 'dark' },
  { label: 'Sistema', value: 'system' },
];

export function ProfileScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  const stamps = useLoyaltyCount();

  function handleLogout() {
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <Screen>
      <AppText variant="heading" weight="bold">
        Perfil
      </AppText>

      {/* Fidelidade */}
      <View style={[styles.loyalty, { backgroundColor: theme.colors.primary }]}>
        <View style={{ flex: 1 }}>
          <AppText variant="small" color={theme.colors.onPrimary}>
            Cartão fidelidade
          </AppText>
          <AppText variant="heading" weight="bold" color={theme.colors.onPrimary}>
            {stamps} {stamps === 1 ? 'carimbo' : 'carimbos'}
          </AppText>
          <AppText variant="caption" color={theme.colors.onPrimary}>
            A cada 10 pedidos, um café grátis.
          </AppText>
        </View>
        <Ionicons name="cafe" size={40} color={theme.colors.onPrimary} />
      </View>

      {/* Meus pedidos */}
      <Pressable
        onPress={() => navigation.navigate('OrderHistory')}
        style={[
          styles.row,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
        ]}
      >
        <Ionicons name="receipt-outline" size={22} color={theme.colors.text} />
        <AppText weight="medium" style={{ flex: 1 }}>
          Meus pedidos
        </AppText>
        <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
      </Pressable>

      {/* Administração */}
      <Pressable
        onPress={() => navigation.navigate('AdminHome')}
        style={[
          styles.row,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
        ]}
      >
        <Ionicons name="construct-outline" size={22} color={theme.colors.text} />
        <AppText weight="medium" style={{ flex: 1 }}>
          Administração
        </AppText>
        <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
      </Pressable>

      {/* Tema */}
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
      </View>

      <View style={{ flex: 1 }} />
      <Button title="Sair" variant="ghost" onPress={handleLogout} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  loyalty: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 20,
  },
  row: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  section: { marginTop: 24, gap: 12 },
  options: { flexDirection: 'row', gap: 8 },
  option: { flex: 1, height: 48, paddingHorizontal: 8 },
});
