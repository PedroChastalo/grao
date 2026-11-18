import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as LocalAuthentication from 'expo-local-authentication';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { AppText, Button, FormField, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/auth.store';
import { useUsersStore } from '@/stores/users.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export function RegisterScreen() {
  const navigation = useNavigation<Nav>();
  const theme = useTheme();
  const login = useAuthStore((s) => s.login);
  const setBiometricEnrolled = useAuthStore((s) => s.setBiometricEnrolled);
  const registerUser = useUsersStore((s) => s.register);
  const findByEmail = useUsersStore((s) => s.findByEmail);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [wantsBiometric, setWantsBiometric] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleBiometricToggle() {
    if (wantsBiometric) {
      setWantsBiometric(false);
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
        'Cadastre sua digital ou Face ID nas configurações do aparelho e tente de novo.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir configurações', onPress: () => Linking.openSettings() },
        ],
      );
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Confirme sua digital para vincular à nova conta',
    });
    if (result.success) setWantsBiometric(true);
  }

  function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Preencha os campos', 'Nome, e-mail e senha são obrigatórios.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Senha muito curta', 'Use pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Senhas diferentes', 'A confirmação não bate com a senha digitada.');
      return;
    }
    if (findByEmail(email)) {
      Alert.alert('E-mail já cadastrado', 'Já existe uma conta com esse e-mail. Faça login.');
      return;
    }

    setLoading(true);
    registerUser({ name: name.trim(), email: email.trim(), password });
    if (wantsBiometric) setBiometricEnrolled(true);
    login('customer');
    navigation.replace('Main');
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <AppText variant="heading" weight="bold">
            Criar conta
          </AppText>
          <AppText variant="body" muted style={styles.subtitle}>
            Leva menos de um minuto. Seus dados ficam só no seu aparelho.
          </AppText>

          <View style={styles.form}>
            <FormField
              label="Nome completo"
              value={name}
              onChangeText={setName}
              placeholder="Seu nome"
            />
            <FormField
              label="E-mail"
              value={email}
              onChangeText={setEmail}
              placeholder="voce@email.com"
              keyboardType="email-address"
            />
            <FormField
              label="Senha"
              value={password}
              onChangeText={setPassword}
              placeholder="Mínimo de 6 caracteres"
              secureTextEntry
            />
            <FormField
              label="Confirmar senha"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Repita a senha"
              secureTextEntry
            />
          </View>

          <Pressable
            onPress={handleBiometricToggle}
            style={[
              styles.biometricRow,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
            ]}
          >
            <Ionicons name="finger-print-outline" size={22} color={theme.colors.text} />
            <View style={{ flex: 1 }}>
              <AppText weight="medium">Entrar com Face ID / Digital</AppText>
              <AppText variant="caption" muted>
                Vincular a biometria do aparelho a esta conta
              </AppText>
            </View>
            <Ionicons
              name={wantsBiometric ? 'checkbox' : 'square-outline'}
              size={22}
              color={wantsBiometric ? theme.colors.primary : theme.colors.textMuted}
            />
          </Pressable>

          <Button
            title="Criar conta"
            loading={loading}
            onPress={handleRegister}
            style={styles.submit}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 24 },
  subtitle: { marginTop: 4 },
  form: { marginTop: 24 },
  biometricRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  submit: { marginTop: 20 },
});
