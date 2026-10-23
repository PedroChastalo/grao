import { Ionicons } from '@expo/vector-icons';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, View } from 'react-native';

import { DeliveryMap } from '@/components/order/DeliveryMap';
import { AppText, Button } from '@/components/ui';
import { OrderStatus, updateOrderStatus } from '@/database/actions/orders';
import { useOrder, useOrderItems } from '@/hooks/orders';
import { useTheme } from '@/hooks/useTheme';
import { formatBRL } from '@/utils/format';

import type { RootStackParamList } from '@/app/navigation/types';

type TrackRoute = RouteProp<RootStackParamList, 'OrderTracking'>;
type Nav = NativeStackNavigationProp<RootStackParamList, 'OrderTracking'>;

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'pendente', label: 'Pedido recebido' },
  { key: 'preparando', label: 'Preparando' },
  { key: 'a_caminho', label: 'A caminho' },
  { key: 'entregue', label: 'Entregue' },
];

export function OrderTrackingScreen() {
  const theme = useTheme();
  const route = useRoute<TrackRoute>();
  const navigation = useNavigation<Nav>();
  const { orderId } = route.params;

  const order = useOrder(orderId);
  const items = useOrderItems(orderId);

  const currentIndex = order ? STEPS.findIndex((s) => s.key === order.status) : 0;
  const progress = currentIndex / (STEPS.length - 1);

  function advance() {
    if (!order) return;
    const next = STEPS[Math.min(currentIndex + 1, STEPS.length - 1)];
    updateOrderStatus(order.id, next.key);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: theme.colors.primarySoft }]}>
          <Ionicons name="checkmark-circle" size={48} color={theme.colors.primary} />
          <AppText variant="title" weight="bold" style={{ marginTop: 8 }}>
            Pedido confirmado!
          </AppText>
          <AppText muted>
            Código {order?.code ?? '...'} · {order ? formatBRL(order.total) : ''}
          </AppText>
        </View>

        {order?.mode === 'delivery' && (
          <View style={{ marginTop: 20 }}>
            <DeliveryMap progress={progress} />
          </View>
        )}

        <View style={styles.timeline}>
          {STEPS.map((step, i) => {
            const done = i <= currentIndex;
            return (
              <View key={step.key} style={styles.step}>
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor: done ? theme.colors.primary : theme.colors.surfaceMuted,
                    },
                  ]}
                >
                  {done && (
                    <Ionicons name="checkmark" size={14} color={theme.colors.onPrimary} />
                  )}
                </View>
                <AppText weight={done ? 'bold' : 'regular'} muted={!done}>
                  {step.label}
                </AppText>
              </View>
            );
          })}
        </View>

        <View style={styles.section}>
          <AppText variant="subtitle" weight="bold">
            Itens
          </AppText>
          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <AppText muted>
                {item.quantity}× {item.productName} ({item.size})
              </AppText>
              <AppText weight="medium">
                {formatBRL(item.unitPrice * item.quantity)}
              </AppText>
            </View>
          ))}
        </View>

        {order?.status !== 'entregue' && (
          <Button
            title="Simular próximo status"
            variant="secondary"
            style={{ marginTop: 24 }}
            onPress={advance}
          />
        )}
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
        ]}
      >
        <Button
          title="Ver meus pedidos"
          variant="ghost"
          style={{ flex: 1 }}
          onPress={() => navigation.replace('OrderHistory')}
        />
        <Button
          title="Início"
          style={{ flex: 1, marginLeft: 12 }}
          onPress={() => navigation.popToTop()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 24 },
  hero: { borderRadius: 20, padding: 24, alignItems: 'center' },
  timeline: { marginTop: 24, gap: 18 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { marginTop: 28, gap: 8 },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  bottomBar: {
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 32,
    borderTopWidth: 1,
  },
});
