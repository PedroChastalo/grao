import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as LocalAuthentication from 'expo-local-authentication';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { AppText, Button, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export function LoginScreen() {
  const navigation = useNavigation<Nav>();
  const theme = useTheme();
  const [loading, setLoading] = useState(false);

  async function handleBiometricLogin() {
    try {
      setLoading(true);
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        Alert.alert(
          'Biometria indisponível',
          'Nenhuma biometria cadastrada neste aparelho. Entrando no modo visitante.',
          [{ text: 'Ok', onPress: () => navigation.replace('Main') }],
        );
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Entrar no Grão',
        fallbackLabel: 'Usar senha do aparelho',
      });

      if (result.success) {
        navigation.replace('Main');
      }
    } catch {
      Alert.alert('Erro', 'Não foi possível autenticar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={[styles.logo, { backgroundColor: theme.colors.primarySoft }]}>
            <AppText variant="heading">🔒</AppText>
          </View>
          <AppText variant="heading" weight="bold">
            Bem-vindo de volta
          </AppText>
          <AppText variant="body" muted center>
            Entre com o reconhecimento facial ou digital do seu aparelho para acessar
            sua conta com segurança.
          </AppText>
        </View>

        <View style={styles.actions}>
          <Button
            title="Entrar com Face ID / Digital"
            loading={loading}
            onPress={handleBiometricLogin}
          />
          <Button
            title="Entrar como visitante"
            variant="ghost"
            onPress={() => navigation.replace('Main')}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingVertical: 24 },
  header: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actions: { gap: 12 },
});
