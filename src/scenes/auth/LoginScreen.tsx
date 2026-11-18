import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as LocalAuthentication from 'expo-local-authentication';
import { useState } from 'react';
import { Alert, Image, ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText, Button, FormField, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore, UserRole } from '@/stores/auth.store';
import { useUsersStore } from '@/stores/users.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const HERO_IMAGE = require('../../../assets/products/coffee-latte.jpg');
const APP_ICON = require('../../../assets/icon.png');

const ROLE_OPTIONS: { label: string; value: UserRole }[] = [
  { label: 'Cliente', value: 'customer' },
  { label: 'Administrador', value: 'admin' },
];

export function LoginScreen() {
  const navigation = useNavigation<Nav>();
  const theme = useTheme();
  const login = useAuthStore((s) => s.login);
  const findByEmail = useUsersStore((s) => s.findByEmail);
  const [role, setRole] = useState<UserRole>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  function enter() {
    login(role);
    navigation.replace('Main');
  }

  function handlePasswordLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Preencha os campos', 'Informe seu e-mail e senha para continuar.');
      return;
    }

    const user = findByEmail(email);
    if (!user) {
      Alert.alert('Conta não encontrada', 'Não existe cadastro com esse e-mail. Crie uma conta primeiro.');
      return;
    }
    if (user.password !== password) {
      Alert.alert('Senha incorreta', 'Confira a senha e tente de novo.');
      return;
    }

    enter();
  }

  async function handleBiometricLogin() {
    try {
      setLoading(true);
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        Alert.alert(
          'Biometria indisponível',
          'Nenhuma biometria cadastrada neste aparelho. Entrando no modo visitante.',
          [{ text: 'Ok', onPress: enter }],
        );
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Entrar no Grão',
        fallbackLabel: 'Usar senha do aparelho',
      });

      if (result.success) {
        enter();
      }
    } catch {
      Alert.alert('Erro', 'Não foi possível autenticar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen padded={false} edges={['bottom']} statusBarStyle="light">
      <ImageBackground source={HERO_IMAGE} resizeMode="cover" style={styles.hero}>
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <View style={styles.logo}>
            <Image source={APP_ICON} style={styles.logoImage} />
          </View>
          <AppText variant="display" weight="bold" color="#FFFFFF" style={styles.heroTitle}>
            Grão
          </AppText>
          <AppText variant="small" color="#EDE4DC">
            Seu cantinho de café, sempre à mão
          </AppText>
        </View>
      </ImageBackground>

      <ScrollView
        style={[styles.sheet, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.sheetContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <AppText variant="heading" weight="bold">
            Bem-vindo de volta
          </AppText>
          <AppText variant="body" muted style={styles.subtitle}>
            Entre com seu e-mail e senha, ou use o reconhecimento facial/digital do seu
            aparelho.
          </AppText>
        </View>

        <View style={styles.roleField}>
          <AppText variant="caption" muted>
            Entrar como
          </AppText>
          <View style={[styles.roleSwitch, { backgroundColor: theme.colors.surfaceMuted }]}>
            {ROLE_OPTIONS.map((opt) => {
              const active = role === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => setRole(opt.value)}
                  style={[
                    styles.roleOption,
                    active && { backgroundColor: theme.colors.primary },
                  ]}
                >
                  <AppText
                    variant="small"
                    weight="bold"
                    color={active ? theme.colors.onPrimary : theme.colors.textMuted}
                  >
                    {opt.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <AppText variant="caption" muted style={styles.roleHint}>
            Permissão de demonstração, sem verificação real.
          </AppText>
        </View>

        <View style={styles.form}>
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
            placeholder="••••••••"
            secureTextEntry
          />
        </View>

        <View style={styles.actions}>
          <Button title="Entrar" onPress={handlePasswordLogin} />

          <View style={styles.divider}>
            <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
            <AppText variant="caption" muted>
              ou
            </AppText>
            <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
          </View>

          <Button
            title="Entrar com Face ID / Digital"
            variant="secondary"
            loading={loading}
            onPress={handleBiometricLogin}
          />

          <Pressable onPress={enter} style={styles.guestLink}>
            <AppText variant="small" weight="medium" color={theme.colors.primary}>
              Entrar como visitante
            </AppText>
          </Pressable>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Register')}
          style={styles.registerLink}
        >
          <AppText variant="small" muted>
            Não tem conta?{' '}
            <AppText variant="small" weight="bold" color={theme.colors.primary}>
              Cadastre-se
            </AppText>
          </AppText>
        </Pressable>

        <View style={styles.footer}>
          <Ionicons name="shield-checkmark" size={14} color={theme.colors.textMuted} />
          <AppText variant="caption" muted>
            Seus dados ficam protegidos no seu aparelho.
          </AppText>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: '40%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(23, 17, 13, 0.55)',
  },
  heroContent: { alignItems: 'center', gap: 6 },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  logoImage: { width: '100%', height: '100%' },
  heroTitle: { letterSpacing: 0.5 },
  sheet: {
    flex: 1,
    marginTop: -28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  sheetContent: { paddingHorizontal: 24, paddingTop: 32, paddingBottom: 28 },
  header: { gap: 8 },
  subtitle: { marginTop: 2 },
  roleField: { marginTop: 20, gap: 8 },
  roleSwitch: { flexDirection: 'row', borderRadius: 12, padding: 4, gap: 4 },
  roleOption: {
    flex: 1,
    height: 38,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleHint: { marginTop: -2 },
  form: { marginTop: 20 },
  actions: { gap: 14, marginTop: 4 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  line: { flex: 1, height: 1 },
  guestLink: { alignItems: 'center', paddingVertical: 6 },
  registerLink: { alignItems: 'center', marginTop: 20 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 20,
  },
});
