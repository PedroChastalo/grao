import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { createOrder, OrderMode } from '@/database/actions/orders';
import { useTheme } from '@/hooks/useTheme';
import { useCartStore } from '@/stores/cart.store';
import { formatBRL } from '@/utils/format';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

const PAYMENTS = ['Pix', 'Cartão', 'Dinheiro'];

export function CartScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();

  const items = useCartStore((s) => s.items);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);

  const [mode, setMode] = useState<OrderMode>('delivery');
  const [address, setAddress] = useState('Rua das Flores, 120 — Curitiba, PR');
  const [payment, setPayment] = useState(PAYMENTS[0]);
  const [coupon, setCoupon] = useState(false);
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const deliveryFee = mode === 'delivery' ? 5 : 0;
  const discount = coupon && subtotal > 0 ? 3 : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  async function handleFinish() {
    if (items.length === 0) return;
    try {
      setLoading(true);
      const order = await createOrder({
        mode,
        address: mode === 'delivery' ? address : undefined,
        paymentMethod: payment,
        deliveryFee,
        discount,
        lines: items.map((i) => ({
          productId: i.productId,
          productName: i.name,
          size: i.size,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
        })),
      });
      clear();
      navigation.replace('OrderTracking', { orderId: order.id });
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Entrega x Retirada */}
        <View style={[styles.toggle, { backgroundColor: theme.colors.surfaceMuted }]}>
          {(['delivery', 'pickup'] as OrderMode[]).map((m) => {
            const active = mode === m;
            return (
              <Pressable
                key={m}
                onPress={() => setMode(m)}
                style={[
                  styles.toggleBtn,
                  active && { backgroundColor: theme.colors.primary },
                ]}
              >
                <AppText
                  weight="bold"
                  color={active ? theme.colors.onPrimary : theme.colors.textMuted}
                >
                  {m === 'delivery' ? 'Entrega' : 'Retirada'}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {mode === 'delivery' && (
          <View style={styles.section}>
            <AppText variant="subtitle" weight="bold">
              Endereço de entrega
            </AppText>
            <TextInput
              value={address}
              onChangeText={setAddress}
              multiline
              style={[
                styles.address,
                {
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                },
              ]}
            />
          </View>
        )}

        {/* Itens */}
        <View style={styles.section}>
          <AppText variant="subtitle" weight="bold">
            Itens
          </AppText>
          {items.length === 0 && (
            <AppText muted style={{ marginTop: 8 }}>
              Seu carrinho está vazio.
            </AppText>
          )}
          {items.map((item) => (
            <View
              key={`${item.productId}|${item.size}`}
              style={[styles.item, { borderBottomColor: theme.colors.border }]}
            >
              <View style={{ flex: 1 }}>
                <AppText weight="bold">{item.name}</AppText>
                <AppText variant="caption" muted>
                  Tam. {item.size} · {formatBRL(item.unitPrice)}
                </AppText>
              </View>

              <View style={styles.stepper}>
                <Pressable
                  onPress={() => decrement(item.productId, item.size)}
                  hitSlop={8}
                  style={[styles.stepBtn, { borderColor: theme.colors.border }]}
                >
                  <Ionicons name="remove" size={16} color={theme.colors.text} />
                </Pressable>
                <AppText weight="bold">{item.quantity}</AppText>
                <Pressable
                  onPress={() => increment(item.productId, item.size)}
                  hitSlop={8}
                  style={[styles.stepBtn, { backgroundColor: theme.colors.primary }]}
                >
                  <Ionicons name="add" size={16} color={theme.colors.onPrimary} />
                </Pressable>
                <Pressable
                  onPress={() => removeItem(item.productId, item.size)}
                  hitSlop={8}
                  style={styles.trash}
                >
                  <Ionicons name="trash-outline" size={18} color={theme.colors.danger} />
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {/* Cupom */}
        <Pressable
          onPress={() => setCoupon((c) => !c)}
          style={[
            styles.coupon,
            {
              borderColor: coupon ? theme.colors.primary : theme.colors.border,
              backgroundColor: theme.colors.surface,
            },
          ]}
        >
          <Ionicons
            name={coupon ? 'pricetag' : 'pricetag-outline'}
            size={18}
            color={theme.colors.primary}
          />
          <AppText weight="bold" style={{ flex: 1 }}>
            Cupom GRAO3 (R$ 3 off)
          </AppText>
          <Ionicons
            name={coupon ? 'checkmark-circle' : 'ellipse-outline'}
            size={20}
            color={coupon ? theme.colors.primary : theme.colors.textMuted}
          />
        </Pressable>

        {/* Pagamento */}
        <View style={styles.section}>
          <AppText variant="subtitle" weight="bold">
            Pagamento
          </AppText>
          <View style={styles.payments}>
            {PAYMENTS.map((p) => {
              const active = payment === p;
              return (
                <Pressable
                  key={p}
                  onPress={() => setPayment(p)}
                  style={[
                    styles.payment,
                    {
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                      backgroundColor: active
                        ? theme.colors.primarySoft
                        : theme.colors.surface,
                    },
                  ]}
                >
                  <AppText weight={active ? 'bold' : 'regular'}>{p}</AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Resumo */}
        <View style={styles.section}>
          <AppText variant="subtitle" weight="bold">
            Resumo
          </AppText>
          <SummaryRow label="Subtotal" value={formatBRL(subtotal)} />
          <SummaryRow label="Taxa de entrega" value={formatBRL(deliveryFee)} />
          {discount > 0 && (
            <SummaryRow label="Desconto" value={`- ${formatBRL(discount)}`} />
          )}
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
            Total
          </AppText>
          <AppText variant="title" weight="bold" color={theme.colors.primary}>
            {formatBRL(total)}
          </AppText>
        </View>
        <Button
          title="Finalizar pedido"
          style={styles.finishBtn}
          loading={loading}
          disabled={items.length === 0}
          onPress={handleFinish}
        />
      </View>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <AppText muted>{label}</AppText>
      <AppText weight="medium">{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 24 },
  toggle: { flexDirection: 'row', borderRadius: 16, padding: 4 },
  toggleBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { marginTop: 24, gap: 8 },
  address: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    minHeight: 64,
    textAlignVertical: 'top',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trash: { marginLeft: 6 },
  coupon: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
  },
  payments: { flexDirection: 'row', gap: 10 },
  payment: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 32,
    borderTopWidth: 1,
  },
  finishBtn: { flex: 1, marginLeft: 20 },
});
