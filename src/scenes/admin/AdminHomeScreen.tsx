import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Screen } from '@/components/ui';
import { useCategories, useProducts } from '@/hooks/catalog';
import { useStores } from '@/hooks/stores';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/auth.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function AdminHomeScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const role = useAuthStore((s) => s.role);

  const products = useProducts('all');
  const categories = useCategories();
  const stores = useStores();

  if (role !== 'admin') {
    return (
      <Screen>
        <View style={styles.denied}>
          <Ionicons name="lock-closed" size={40} color={theme.colors.textMuted} />
          <AppText variant="subtitle" weight="bold" center style={styles.deniedTitle}>
            Acesso restrito
          </AppText>
          <AppText variant="small" muted center>
            Essa área é exclusiva para administradores. Entre novamente escolhendo o
            papel de administrador.
          </AppText>
          <Button title="Voltar" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }

  const cards = [
    {
      icon: 'cafe' as const,
      title: 'Produtos',
      count: products.length,
      route: 'AdminProducts' as const,
    },
    {
      icon: 'pricetags' as const,
      title: 'Categorias',
      count: categories.length,
      route: 'AdminCategories' as const,
    },
    {
      icon: 'storefront' as const,
      title: 'Lojas',
      count: stores.length,
      route: 'AdminStores' as const,
    },
  ];

  return (
    <Screen>
      <AppText variant="heading" weight="bold">
        Administração
      </AppText>
      <AppText variant="small" muted>
        Gerencie o conteúdo do aplicativo.
      </AppText>

      <View style={styles.grid}>
        {cards.map((card) => (
          <Pressable
            key={card.title}
            onPress={() => navigation.navigate(card.route)}
            style={[
              styles.card,
              theme.shadow.card,
              { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg },
            ]}
          >
            <View style={[styles.iconBox, { backgroundColor: theme.colors.primarySoft }]}>
              <Ionicons name={card.icon} size={24} color={theme.colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="subtitle" weight="bold">
                {card.title}
              </AppText>
              <AppText variant="caption" muted>
                {card.count} {card.count === 1 ? 'item' : 'itens'}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  denied: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  deniedTitle: { marginTop: 4 },
  grid: { marginTop: 24, gap: 12 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
