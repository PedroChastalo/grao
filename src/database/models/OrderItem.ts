import { Model, Relation } from '@nozbe/watermelondb';
import { field, relation, text } from '@nozbe/watermelondb/decorators';
import { Associations } from '@nozbe/watermelondb/Model';

import type { Order } from './Order';
import type { Product } from './Product';

export class OrderItem extends Model {
  static table = 'order_items';
  static associations: Associations = {
    orders: { type: 'belongs_to', key: 'order_id' },
    products: { type: 'belongs_to', key: 'product_id' },
  };

  @field('order_id') orderId: string;
  @field('product_id') productId: string;
  @text('product_name') productName: string;
  @text('size') size: string;
  @field('quantity') quantity: number;
  @field('unit_price') unitPrice: number;

  @relation('orders', 'order_id') order: Relation<Order>;
  @relation('products', 'product_id') product: Relation<Product>;
}
