import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Alert, FlatList, Pressable, StyleSheet, View } from 'react-native';

import { AdminRow } from '@/components/admin/AdminRow';
import { AppText, Screen } from '@/components/ui';
import { deleteCategory } from '@/database/actions/admin';
import { useCategories } from '@/hooks/catalog';
import { useTheme } from '@/hooks/useTheme';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function AdminCategoriesScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const categories = useCategories();

  async function handleDelete(id: string) {
    try {
      await deleteCategory(id);
    } catch (error) {
      Alert.alert('Não foi possível excluir', (error as Error).message);
    }
  }

  return (
    <Screen padded={false} edges={['bottom']}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Pressable
            onPress={() => navigation.navigate('AdminCategoryForm', {})}
            style={[styles.addBtn, { backgroundColor: theme.colors.primary }]}
          >
            <Ionicons name="add" size={20} color={theme.colors.onPrimary} />
            <AppText weight="bold" color={theme.colors.onPrimary}>
              Nova categoria
            </AppText>
          </Pressable>
        }
        renderItem={({ item }) => (
          <AdminRow
            title={item.name}
            subtitle={`Ordem ${item.sort}`}
            onEdit={() => navigation.navigate('AdminCategoryForm', { categoryId: item.id })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <AppText muted center style={{ marginTop: 32 }}>
            Nenhuma categoria cadastrada.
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
