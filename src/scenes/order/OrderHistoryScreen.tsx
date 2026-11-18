import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import type { Order } from '@/database';
import { useOrders } from '@/hooks/orders';
import { useTheme } from '@/hooks/useTheme';
import { formatBRL, formatDateTime } from '@/utils/format';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OrderHistory'>;

const STATUS_LABEL: Record<string, string> = {
  pendente: 'Recebido',
  preparando: 'Preparando',
  a_caminho: 'A caminho',
  entregue: 'Entregue',
};

const MODE_LABEL: Record<string, string> = {
  delivery: 'Entrega',
  pickup: 'Retirada',
  table: 'Mesa',
};

export function OrderHistoryScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const orders = useOrders();

  function renderItem(order: Order) {
    return (
      <Pressable
        onPress={() => navigation.navigate('OrderTracking', { orderId: order.id })}
        style={[
          styles.card,
          theme.shadow.card,
          { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg },
        ]}
      >
        <View style={styles.cardTop}>
          <AppText weight="bold">{order.code}</AppText>
          <View
            style={[styles.badge, { backgroundColor: theme.colors.primarySoft }]}
          >
            <AppText variant="caption" weight="bold" color={theme.colors.primaryDark}>
              {STATUS_LABEL[order.status] ?? order.status}
            </AppText>
          </View>
        </View>
        <AppText variant="caption" muted>
          {formatDateTime(order.createdAt)} ·{' '}
          {order.mode === 'table' && order.note ? order.note : MODE_LABEL[order.mode] ?? order.mode}
        </AppText>
        <AppText variant="subtitle" weight="bold" style={{ marginTop: 6 }}>
          {formatBRL(order.total)}
        </AppText>
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => renderItem(item)}
        ListEmptyComponent={
          <AppText muted center style={{ marginTop: 40 }}>
            Você ainda não fez nenhum pedido.
          </AppText>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, gap: 12 },
  card: { padding: 16 },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
});
