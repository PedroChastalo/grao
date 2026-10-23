import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { CategoryChip } from '@/components/catalog/CategoryChip';
import { ProductCard } from '@/components/catalog/ProductCard';
import { AppText, Screen } from '@/components/ui';
import type { Product } from '@/database';
import { useCategories, useProducts } from '@/hooks/catalog';
import { useTheme } from '@/hooks/useTheme';
import { useCartStore } from '@/stores/cart.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const addItem = useCartStore((s) => s.addItem);

  const [selected, setSelected] = useState('all');
  const [search, setSearch] = useState('');

  const categories = useCategories();
  const products = useProducts(selected, search);

  const chips = [{ id: 'all', name: 'Todos' }, ...categories];

  function handleAdd(product: Product) {
    addItem({
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      size: 'M',
      unitPrice: product.price,
    });
  }

  return (
    <Screen padded={false} edges={['top']}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.topBar}>
              <View>
                <AppText variant="caption" muted>
                  Localização
                </AppText>
                <AppText variant="subtitle" weight="bold">
                  Curitiba, PR
                </AppText>
              </View>
              <View style={styles.topActions}>
                <Pressable
                  onPress={() => navigation.navigate('QRScanner')}
                  style={[
                    styles.iconBtn,
                    { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
                  ]}
                >
                  <Ionicons name="qr-code" size={20} color={theme.colors.text} />
                </Pressable>
                <Pressable
                  onPress={() => navigation.navigate('Cart')}
                  style={[styles.iconBtn, { backgroundColor: theme.colors.primary }]}
                >
                  <Ionicons name="bag-handle" size={20} color={theme.colors.onPrimary} />
                </Pressable>
              </View>
            </View>

            <View
              style={[
                styles.search,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
              ]}
            >
              <Ionicons name="search" size={18} color={theme.colors.textMuted} />
              <TextInput
                placeholder="Buscar café"
                placeholderTextColor={theme.colors.textMuted}
                value={search}
                onChangeText={setSearch}
                style={[styles.searchInput, { color: theme.colors.text }]}
              />
            </View>

            <View style={[styles.promo, { backgroundColor: theme.colors.primary }]}>
              <AppText variant="caption" weight="bold" color={theme.colors.onPrimary}>
                PROMO
              </AppText>
              <AppText variant="title" weight="bold" color={theme.colors.onPrimary}>
                Compre 1, leve 2
              </AppText>
              <AppText variant="small" color={theme.colors.onPrimary}>
                Válido nos cafés especiais hoje
              </AppText>
            </View>

            <FlatList
              data={chips}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chips}
              renderItem={({ item }) => (
                <CategoryChip
                  label={item.name}
                  active={selected === item.id}
                  onPress={() => setSelected(item.id)}
                />
              )}
            />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              onAdd={() => handleAdd(item)}
            />
          </View>
        )}
        ListEmptyComponent={
          <AppText muted center style={{ marginTop: 32 }}>
            Nenhum café encontrado.
          </AppText>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  column: { gap: 12 },
  topBar: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topActions: { flexDirection: 'row', gap: 10 },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
  },
  searchInput: { flex: 1, fontSize: 16 },
  promo: {
    marginTop: 16,
    padding: 18,
    borderRadius: 20,
    gap: 2,
  },
  chips: { marginTop: 20, marginBottom: 16 },
  cardWrap: { flex: 1, marginBottom: 12 },
});
