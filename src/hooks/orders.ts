import { Q } from '@nozbe/watermelondb';
import { of } from 'rxjs';

import { LoyaltyStamp, Order, OrderItem, database } from '@/database';

import { useObservable } from './useObservable';

export function useOrders(): Order[] {
  return useObservable(
    () => database.get<Order>('orders').query(Q.sortBy('created_at', Q.desc)).observe(),
    [],
    [],
  );
}

export function useOrder(orderId: string): Order | null {
  return useObservable<Order | null>(
    () =>
      orderId
        ? database.get<Order>('orders').findAndObserve(orderId)
        : of(null),
    [orderId],
    null,
  );
}

export function useOrderItems(orderId: string): OrderItem[] {
  return useObservable(
    () =>
      database
        .get<OrderItem>('order_items')
        .query(Q.where('order_id', orderId))
        .observe(),
    [orderId],
    [],
  );
}

export function useLoyaltyCount(): number {
  return useObservable(
    () => database.get<LoyaltyStamp>('loyalty_stamps').query().observeCount(),
    [],
    0,
  );
}
