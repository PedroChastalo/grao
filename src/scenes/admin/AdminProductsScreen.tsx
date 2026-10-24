import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { AdminRow } from '@/components/admin/AdminRow';
import { AppText, Screen } from '@/components/ui';
import { deleteProduct } from '@/database/actions/admin';
import { useProducts } from '@/hooks/catalog';
import { useTheme } from '@/hooks/useTheme';
import { formatBRL } from '@/utils/format';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function AdminProductsScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const products = useProducts('all');

  return (
    <Screen padded={false} edges={['bottom']}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Pressable
            onPress={() => navigation.navigate('AdminProductForm', {})}
            style={[styles.addBtn, { backgroundColor: theme.colors.primary }]}
          >
            <Ionicons name="add" size={20} color={theme.colors.onPrimary} />
            <AppText weight="bold" color={theme.colors.onPrimary}>
              Novo produto
            </AppText>
          </Pressable>
        }
        renderItem={({ item }) => (
          <AdminRow
            title={item.name}
            subtitle={formatBRL(item.price)}
            onEdit={() => navigation.navigate('AdminProductForm', { productId: item.id })}
            onDelete={() => deleteProduct(item.id)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <AppText muted center style={{ marginTop: 32 }}>
            Nenhum produto cadastrado.
          </AppText>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: 14,
    marginBottom: 16,
  },
});
