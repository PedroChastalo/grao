import { Model, Query } from '@nozbe/watermelondb';
import { children, field, text } from '@nozbe/watermelondb/decorators';
import { Associations } from '@nozbe/watermelondb/Model';

import type { Product } from './Product';

export class Category extends Model {
  static table = 'categories';
  static associations: Associations = {
    products: { type: 'has_many', foreignKey: 'category_id' },
  };

  @text('name') name: string;
  @text('slug') slug: string;
  @field('sort') sort: number;
  @children('products') products: Query<Product>;
}
