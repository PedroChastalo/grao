import { Model, Relation } from '@nozbe/watermelondb';
import { date, field, relation } from '@nozbe/watermelondb/decorators';
import { Associations } from '@nozbe/watermelondb/Model';

import type { Product } from './Product';

export class Favorite extends Model {
  static table = 'favorites';
  static associations: Associations = {
    products: { type: 'belongs_to', key: 'product_id' },
  };

  @field('product_id') productId: string;
  @date('created_at') createdAt: Date;

  @relation('products', 'product_id') product: Relation<Product>;
}
