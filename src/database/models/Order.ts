import { Model, Query } from '@nozbe/watermelondb';
import { children, date, field, text } from '@nozbe/watermelondb/decorators';
import { Associations } from '@nozbe/watermelondb/Model';

import type { OrderItem } from './OrderItem';

export class Order extends Model {
  static table = 'orders';
  static associations: Associations = {
    order_items: { type: 'has_many', foreignKey: 'order_id' },
  };

  @text('code') code: string;
  @text('status') status: string;
  @text('mode') mode: string;
  @field('subtotal') subtotal: number;
  @field('delivery_fee') deliveryFee: number;
  @field('discount') discount: number;
  @field('total') total: number;
  @text('address') address?: string;
  @text('payment_method') paymentMethod: string;
  @text('note') note?: string;
  @date('created_at') createdAt: Date;

  @children('order_items') items: Query<OrderItem>;
}
