import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import type { Product } from '@/database';
import { useTheme } from '@/hooks/useTheme';
import { formatBRL } from '@/utils/format';

import { ProductThumb } from './ProductThumb';

type Props = {
  product: Product;
  onPress: () => void;
  onAdd: () => void;
};

export function ProductCard({ product, onPress, onAdd }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        theme.shadow.card,
        { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg },
      ]}
    >
      <View>
        <ProductThumb height={130} rounded={theme.radius.md} />
        <View style={[styles.rating, { backgroundColor: theme.colors.surface }]}>
          <Ionicons name="star" size={12} color={theme.colors.star} />
          <AppText variant="caption" weight="bold">
            {product.rating.toFixed(1)}
          </AppText>
        </View>
      </View>

      <AppText variant="subtitle" weight="bold" numberOfLines={1} style={styles.name}>
        {product.name}
      </AppText>
      {!!product.subtitle && (
        <AppText variant="caption" muted numberOfLines={1}>
          {product.subtitle}
        </AppText>
      )}

      <View style={styles.footer}>
        <AppText variant="subtitle" weight="bold">
          {formatBRL(product.price)}
        </AppText>
        <Pressable
          onPress={onAdd}
          hitSlop={8}
          style={[
            styles.add,
            { backgroundColor: theme.colors.primary, borderRadius: theme.radius.md },
          ]}
        >
          <Ionicons name="add" size={20} color={theme.colors.onPrimary} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: 10 },
  rating: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  name: { marginTop: 10 },
  footer: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  add: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
});
