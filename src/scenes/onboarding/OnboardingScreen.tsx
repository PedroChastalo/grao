import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { darkTheme } from '@/theme';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen() {
  const navigation = useNavigation<Nav>();
  const t = darkTheme;

  function handleStart() {
    navigation.replace('Login');
  }

  return (
    <View style={[styles.container, { backgroundColor: t.colors.background }]}>
      <View style={styles.hero}>
        <View style={[styles.badge, { backgroundColor: t.colors.primarySoft }]}>
          <AppText variant="display">☕</AppText>
        </View>
      </View>

      <View style={styles.footer}>
        <AppText variant="display" weight="bold" color={t.colors.text}>
          Apaixone-se por café em cada gole
        </AppText>
        <AppText variant="body" color={t.colors.textMuted} style={styles.subtitle}>
          Bem-vindo ao Grão — peça, acompanhe a entrega e junte recompensas no seu
          cantinho de café.
        </AppText>

        <Button title="Começar" onPress={handleStart} style={styles.cta} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'space-between' },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  badge: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { gap: 12, paddingBottom: 24 },
  subtitle: { marginTop: 4 },
  cta: { marginTop: 24 },
});
