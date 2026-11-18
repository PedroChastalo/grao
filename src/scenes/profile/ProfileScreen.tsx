import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as LocalAuthentication from 'expo-local-authentication';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Screen } from '@/components/ui';
import { useLoyaltyCount } from '@/hooks/orders';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/auth.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ProfileScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const stamps = useLoyaltyCount();
  const role = useAuthStore((s) => s.role);
  const logout = useAuthStore((s) => s.logout);
  const biometricEnrolled = useAuthStore((s) => s.biometricEnrolled);
  const setBiometricEnrolled = useAuthStore((s) => s.setBiometricEnrolled);

  function handleLogout() {
    logout();
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  async function handleBiometric() {
    if (biometricEnrolled) {
      Alert.alert('Remover biometria', 'Deseja desvincular a digital/Face ID desta conta?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Remover', style: 'destructive', onPress: () => setBiometricEnrolled(false) },
      ]);
      return;
    }

    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) {
      Alert.alert('Indisponível', 'Este aparelho não tem sensor de biometria.');
      return;
    }

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) {
      Alert.alert(
        'Nenhuma digital cadastrada',
        'Cadastre sua digital ou Face ID nas configurações do aparelho e depois volte aqui para vincular à sua conta.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir configurações', onPress: () => Linking.openSettings() },
        ],
      );
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Confirme sua digital para vincular à conta',
    });
    if (result.success) {
      setBiometricEnrolled(true);
      Alert.alert('Pronto!', 'Sua biometria foi vinculada à conta.');
    }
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

      {/* Biometria */}
      <Pressable
        onPress={handleBiometric}
        style={[
          styles.row,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
        ]}
      >
        <Ionicons name="finger-print-outline" size={22} color={theme.colors.text} />
        <View style={{ flex: 1 }}>
          <AppText weight="medium">Biometria</AppText>
          <AppText variant="caption" muted>
            {biometricEnrolled ? 'Vinculada a esta conta' : 'Cadastrar digital / Face ID'}
          </AppText>
        </View>
        {biometricEnrolled ? (
          <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
        ) : (
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
        )}
      </Pressable>

      {/* Administração (somente para o papel admin) */}
      {role === 'admin' && (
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
      )}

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
});
