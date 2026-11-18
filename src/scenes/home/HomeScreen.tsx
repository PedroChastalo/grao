import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  FlatList,
  ImageBackground,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import type { RootStackParamList } from '@/app/navigation/types';
import { CategoryChip } from '@/components/catalog/CategoryChip';
import { ProductCard } from '@/components/catalog/ProductCard';
import { AppText, Screen } from '@/components/ui';
import type { Product } from '@/database';
import { useCategories, useProducts } from '@/hooks/catalog';
import { useTheme } from '@/hooks/useTheme';
import { useCartStore } from '@/stores/cart.store';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const PROMO_IMAGE = require('../../../assets/products/coffee-latte.jpg');
const TOAST_DURATION = 2200;

export function HomeScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const addItem = useCartStore((s) => s.addItem);
  const tableLabel = useCartStore((s) => s.tableLabel);
  const clearTable = useCartStore((s) => s.clearTable);

  const [selected, setSelected] = useState('all');
  const [search, setSearch] = useState('');
  const [cartNotice, setCartNotice] = useState<{ name: string; token: number } | null>(null);
  const toastProgress = useRef(new Animated.Value(0)).current;

  const categories = useCategories();
  const products = useProducts(selected, search);
  const chips = [{ id: 'all', name: 'Todos' }, ...categories];

  useEffect(() => {
    if (!cartNotice) return;
    toastProgress.setValue(0);
    Animated.timing(toastProgress, {
      toValue: 1,
      duration: TOAST_DURATION,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
    const timeout = setTimeout(() => setCartNotice(null), TOAST_DURATION);
    return () => clearTimeout(timeout);
  }, [cartNotice, toastProgress]);

  function handleAdd(product: Product) {
    addItem({
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      size: 'M',
      unitPrice: product.price,
    });
    setCartNotice({ name: product.name, token: Date.now() });
  }

  return (
    <Screen
      padded={false}
      edges={['top']}
      backgroundColor="#1D1D1D"
      statusBarStyle="light"
    >
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        style={[styles.list, { backgroundColor: theme.colors.background }]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.darkHeader}>
              <View style={styles.locationRow}>
                <View>
                  <AppText variant="caption" color="#A2A2A2" style={styles.locationLabel}>
                    Localização
                  </AppText>
                  <View style={styles.locationValue}>
                    <AppText variant="small" weight="medium" color="#FFFFFF">
                      Santa Helena, PR
                    </AppText>
                    <Ionicons name="chevron-down" size={14} color="#FFFFFF" />
                  </View>
                </View>

                <Pressable
                  accessibilityLabel="Abrir carrinho"
                  onPress={() => navigation.navigate('Cart')}
                  style={[styles.cartButton, { backgroundColor: theme.colors.primary }]}
                >
                  <Ionicons name="bag-handle-outline" size={20} color="#FFFFFF" />
                </Pressable>
              </View>

              <View style={styles.searchRow}>
                <View style={styles.search}>
                  <Ionicons name="search" size={20} color="#A2A2A2" />
                  <TextInput
                    placeholder="Buscar café"
                    placeholderTextColor="#A2A2A2"
                    value={search}
                    onChangeText={setSearch}
                    style={styles.searchInput}
                  />
                </View>
                <Pressable
                  accessibilityLabel="Ler QR code"
                  onPress={() => navigation.navigate('QRScanner')}
                  style={[styles.filterButton, { backgroundColor: theme.colors.primary }]}
                >
                  <Ionicons name="qr-code-outline" size={22} color="#FFFFFF" />
                </Pressable>
              </View>

              {tableLabel && (
                <View style={styles.tableBanner}>
                  <Ionicons name="qr-code" size={16} color="#FFFFFF" />
                  <AppText variant="small" weight="bold" color="#FFFFFF" style={{ flex: 1 }}>
                    Pedido para {tableLabel}
                  </AppText>
                  <Pressable onPress={clearTable} accessibilityLabel="Cancelar mesa">
                    <AppText variant="caption" weight="bold" color="#FFFFFF">
                      Cancelar
                    </AppText>
                  </Pressable>
                </View>
              )}
            </View>

            <View style={styles.promoWrap}>
              <ImageBackground
                source={PROMO_IMAGE}
                resizeMode="cover"
                imageStyle={styles.promoImage}
                style={styles.promo}
              >
                <View style={styles.promoOverlay} />
                <View style={styles.promoContent}>
                  <View style={styles.promoBadge}>
                    <AppText variant="caption" weight="bold" color="#FFFFFF">
                      Promo
                    </AppText>
                  </View>
                  <AppText variant="title" weight="bold" color="#FFFFFF" style={styles.promoTitle}>
                    Na compra de 1,{`\n`}o 2º tem 45% off
                  </AppText>
                </View>
              </ImageBackground>
            </View>

            <FlatList
              data={chips}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsContent}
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
          <AppText muted center style={styles.empty}>
            Nenhum café encontrado.
          </AppText>
        }
      />
      {cartNotice && (
        <View
          pointerEvents="none"
          style={[styles.toast, { backgroundColor: theme.colors.text }]}
        >
          <View style={styles.toastRow}>
            <View style={[styles.toastIcon, { backgroundColor: theme.colors.primary }]}>
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.toastCopy}>
              <AppText variant="caption" color={theme.colors.textInverse}>
                Adicionado ao carrinho
              </AppText>
              <AppText
                variant="small"
                weight="bold"
                color={theme.colors.textInverse}
                numberOfLines={1}
              >
                {cartNotice.name}
              </AppText>
            </View>
          </View>

          <View style={styles.toastTrack}>
            <Animated.View
              style={[
                styles.toastFill,
                {
                  backgroundColor: theme.colors.primary,
                  width: toastProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 28 },
  list: { flex: 1 },
  column: { gap: 14, paddingHorizontal: 20 },
  darkHeader: {
    backgroundColor: '#1D1D1D',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 112,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationLabel: { marginBottom: 4 },
  locationValue: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: { flexDirection: 'row', gap: 12, marginTop: 24 },
  search: {
    flex: 1,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: '#313131',
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Sora_400Regular',
  },
  tableBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#3A2A1C',
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoWrap: { paddingHorizontal: 24, marginTop: -82 },
  promo: {
    height: 140,
    overflow: 'hidden',
    borderRadius: 16,
    justifyContent: 'center',
  },
  promoImage: { borderRadius: 16 },
  promoOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(25, 16, 10, 0.48)',
  },
  promoContent: { paddingHorizontal: 18, alignItems: 'flex-start' },
  promoBadge: {
    backgroundColor: '#ED5151',
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  promoTitle: {
    marginTop: 8,
    fontSize: 21,
    lineHeight: 26,
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  chips: { marginTop: 18, marginBottom: 18 },
  chipsContent: { paddingHorizontal: 20 },
  cardWrap: { flex: 1, marginBottom: 14 },
  empty: { marginTop: 32, paddingHorizontal: 20 },
  toast: {
    position: 'absolute',
    right: 20,
    bottom: 18,
    left: 20,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  toastRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  toastTrack: {
    marginTop: 10,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    overflow: 'hidden',
  },
  toastFill: { height: '100%', borderRadius: 2 },
  toastIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastCopy: { flex: 1, gap: 2 },
});
