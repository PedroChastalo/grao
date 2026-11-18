import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Button } from '@/components/ui';
import { darkTheme } from '@/theme';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

const HERO_IMAGE = require('../../../assets/products/coffee-iced.jpg');

export function OnboardingScreen() {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const t = darkTheme;

  function handleStart() {
    navigation.replace('Login');
  }

  return (
    <View style={[styles.container, { backgroundColor: t.colors.background }]}>
      <StatusBar style="light" />

      <ImageBackground source={HERO_IMAGE} resizeMode="cover" style={styles.hero}>
        <View style={styles.shade} />
        <LinearGradient
          colors={[
            `${t.colors.background}00`,
            `${t.colors.background}CC`,
            `${t.colors.background}FF`,
          ]}
          locations={[0, 0.65, 1]}
          style={styles.fade}
        />
      </ImageBackground>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 20) + 12 }]}>
        <View style={[styles.pill, { backgroundColor: t.colors.surfaceMuted }]}>
          <AppText variant="caption" weight="bold" color={t.colors.primary}>
            NOVO POR AQUI?
          </AppText>
        </View>

        <AppText variant="display" weight="bold" color={t.colors.text}>
          Apaixone-se por café em cada gole
        </AppText>
        <AppText variant="body" color={t.colors.textMuted} style={styles.subtitle}>
          Bem-vindo ao Grão. Peça, acompanhe a entrega e junte recompensas no seu
          cantinho de café.
        </AppText>

        <Button title="Começar" onPress={handleStart} style={styles.cta} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { flex: 1.1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  shade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 8, 7, 0.35)',
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '62%',
  },
  footer: { gap: 12, paddingHorizontal: 24, paddingTop: 0 },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 4,
  },
  subtitle: { marginTop: 4 },
  cta: { marginTop: 24 },
});
