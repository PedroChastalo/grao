import { Ionicons } from '@expo/vector-icons';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ProductThumb } from '@/components/catalog/ProductThumb';
import { AppText, Button } from '@/components/ui';
import { Product, database } from '@/database';
import { getProductById, toggleFavorite } from '@/database/actions/catalog';
import { useIsFavorite } from '@/hooks/catalog';
import { useTheme } from '@/hooks/useTheme';
import { useCartStore } from '@/stores/cart.store';
import { formatBRL } from '@/utils/format';

import type { RootStackParamList } from '@/app/navigation/types';

type DetailRoute = RouteProp<RootStackParamList, 'ProductDetail'>;
type Nav = NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;

const SIZES = [
  { key: 'S', factor: 0.85 },
  { key: 'M', factor: 1 },
  { key: 'L', factor: 1.18 },
];

function priceForSize(base: number, factor: number): number {
  return Math.round(base * factor * 10) / 10;
}

export function ProductDetailScreen() {
  const theme = useTheme();
  const route = useRoute<DetailRoute>();
  const navigation = useNavigation<Nav>();
  const { productId } = route.params;

  const [product, setProduct] = useState<Product | null>(null);
  const [size, setSize] = useState('M');
  const isFavorite = useIsFavorite(productId);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    let mounted = true;
    getProductById(productId)
      .then((p) => mounted && setProduct(p))
      .catch(() => mounted && setProduct(null));
    return () => {
      mounted = false;
    };
  }, [productId]);

  if (!product) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <AppText muted>Carregando…</AppText>
      </View>
    );
  }

  const factor = SIZES.find((s) => s.key === size)?.factor ?? 1;
  const price = priceForSize(product.price, factor);

  function handleAdd(goToCart: boolean) {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      size,
      unitPrice: price,
    });
    if (goToCart) navigation.navigate('Cart');
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ProductThumb height={240} rounded={theme.radius.xl} fontSize={90} />

        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <AppText variant="heading" weight="bold">
              {product.name}
            </AppText>
            {!!product.subtitle && (
              <AppText variant="small" muted>
                {product.subtitle}
              </AppText>
            )}
          </View>
          <Pressable
            onPress={() => toggleFavorite(product.id)}
            hitSlop={8}
            style={[styles.favBtn, { borderColor: theme.colors.border }]}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? theme.colors.danger : theme.colors.text}
            />
          </Pressable>
        </View>

        <View style={styles.rating}>
          <Ionicons name="star" size={16} color={theme.colors.star} />
          <AppText weight="bold">{product.rating.toFixed(1)}</AppText>
          <AppText variant="small" muted>
            ({product.ratingCount})
          </AppText>
        </View>

        <AppText variant="subtitle" weight="bold" style={styles.sectionTitle}>
          Descrição
        </AppText>
        <AppText variant="small" muted>
          {product.description}
        </AppText>

        <AppText variant="subtitle" weight="bold" style={styles.sectionTitle}>
          Tamanho
        </AppText>
        <View style={styles.sizes}>
          {SIZES.map((s) => {
            const active = size === s.key;
            return (
              <Pressable
                key={s.key}
                onPress={() => setSize(s.key)}
                style={[
                  styles.size,
                  {
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active
                      ? theme.colors.primarySoft
                      : theme.colors.surface,
                  },
                ]}
              >
                <AppText weight={active ? 'bold' : 'regular'}>{s.key}</AppText>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
        ]}
      >
        <View>
          <AppText variant="caption" muted>
            Preço
          </AppText>
          <AppText variant="title" weight="bold" color={theme.colors.primary}>
            {formatBRL(price)}
          </AppText>
        </View>
        <Button title="Adicionar" style={styles.buyBtn} onPress={() => handleAdd(true)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 20, paddingBottom: 24 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 20, gap: 12 },
  favBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  sectionTitle: { marginTop: 24, marginBottom: 8 },
  sizes: { flexDirection: 'row', gap: 12, marginTop: 4 },
  size: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 32,
    borderTopWidth: 1,
  },
  buyBtn: { flex: 1, marginLeft: 20 },
});
