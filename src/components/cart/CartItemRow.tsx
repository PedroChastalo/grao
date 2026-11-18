import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import type { CartItem } from '@/stores/cart.store';
import { useTheme } from '@/hooks/useTheme';
import { formatBRL } from '@/utils/format';

type Props = {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

const SWIPE_THRESHOLD = -80;
const MAX_SWIPE = -96;

export function CartItemRow({ item, onIncrement, onDecrement, onRemove }: Props) {
  const theme = useTheme();
  const translateX = useRef(new Animated.Value(0)).current;
  const rowHeight = useRef(new Animated.Value(1)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > Math.abs(gesture.dy) && Math.abs(gesture.dx) > 6,
      onPanResponderMove: (_, gesture) => {
        const next = Math.max(MAX_SWIPE, Math.min(0, gesture.dx));
        translateX.setValue(next);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < SWIPE_THRESHOLD) {
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: -400,
              duration: 180,
              useNativeDriver: true,
            }),
            Animated.timing(rowHeight, {
              toValue: 0,
              duration: 180,
              useNativeDriver: false,
            }),
          ]).start(onRemove);
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 6,
          }).start();
        }
      },
    }),
  ).current;

  return (
    <Animated.View
      style={{
        maxHeight: rowHeight.interpolate({ inputRange: [0, 1], outputRange: [0, 200] }),
        opacity: rowHeight,
      }}
    >
      <View style={[styles.backdrop, { backgroundColor: theme.colors.danger }]}>
        <Ionicons name="trash" size={20} color="#FFFFFF" />
      </View>

      <Animated.View
        style={[
          styles.row,
          {
            borderBottomColor: theme.colors.border,
            backgroundColor: theme.colors.background,
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={{ flex: 1 }}>
          <AppText weight="bold">{item.name}</AppText>
          <AppText variant="caption" muted>
            Tam. {item.size} · {formatBRL(item.unitPrice)}
          </AppText>
        </View>

        <View style={styles.stepper}>
          <Pressable
            onPress={onDecrement}
            hitSlop={8}
            style={[styles.stepBtn, { borderColor: theme.colors.border }]}
          >
            <Ionicons name="remove" size={16} color={theme.colors.text} />
          </Pressable>
          <AppText weight="bold">{item.quantity}</AppText>
          <Pressable
            onPress={onIncrement}
            hitSlop={8}
            style={[styles.stepBtn, { backgroundColor: theme.colors.primary }]}
          >
            <Ionicons name="add" size={16} color={theme.colors.onPrimary} />
          </Pressable>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 22,
  },
  row: {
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
});
