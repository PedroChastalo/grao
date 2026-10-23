import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, StyleSheet, View } from 'react-native';

import { ProductCard } from '@/components/catalog/ProductCard';
import { AppText, Screen } from '@/components/ui';
import type { Product } from '@/database';
import { useFavoriteProducts } from '@/hooks/catalog';
import { useCartStore } from '@/stores/cart.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function FavoritesScreen() {
  const navigation = useNavigation<Nav>();
  const favorites = useFavoriteProducts();
  const addItem = useCartStore((s) => s.addItem);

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
        data={favorites}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <AppText variant="heading" weight="bold" style={styles.title}>
            Favoritos
          </AppText>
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
          <AppText muted center style={{ marginTop: 40 }}>
            Você ainda não favoritou nenhum café. Toque no coração em um produto.
          </AppText>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  column: { gap: 12 },
  title: { marginTop: 8, marginBottom: 16 },
  cardWrap: { flex: 1, marginBottom: 12 },
});
