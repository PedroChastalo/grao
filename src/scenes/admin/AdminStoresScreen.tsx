import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { AdminRow } from '@/components/admin/AdminRow';
import { AppText, Screen } from '@/components/ui';
import { deleteStore } from '@/database/actions/stores';
import { useStores } from '@/hooks/stores';
import { useTheme } from '@/hooks/useTheme';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function AdminStoresScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const stores = useStores();

  return (
    <Screen padded={false} edges={['bottom']}>
      <FlatList
        data={stores}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Pressable
            onPress={() => navigation.navigate('AdminStoreForm', {})}
            style={[styles.addBtn, { backgroundColor: theme.colors.primary }]}
          >
            <Ionicons name="add" size={20} color={theme.colors.onPrimary} />
            <AppText weight="bold" color={theme.colors.onPrimary}>
              Nova loja
            </AppText>
          </Pressable>
        }
        renderItem={({ item }) => (
          <AdminRow
            title={`${item.name}${item.active ? '' : ' (inativa)'}`}
            subtitle={item.address || 'Sem endereço'}
            onEdit={() => navigation.navigate('AdminStoreForm', { storeId: item.id })}
            onDelete={() => deleteStore(item.id)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <AppText muted center style={{ marginTop: 32 }}>
            Nenhuma loja cadastrada.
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
