import { Model, Query, Relation } from '@nozbe/watermelondb';
import { children, date, field, relation, text } from '@nozbe/watermelondb/decorators';
import { Associations } from '@nozbe/watermelondb/Model';

import type { Category } from './Category';
import type { Favorite } from './Favorite';
import type { OrderItem } from './OrderItem';

export class Product extends Model {
  static table = 'products';
  static associations: Associations = {
    categories: { type: 'belongs_to', key: 'category_id' },
    favorites: { type: 'has_many', foreignKey: 'product_id' },
    order_items: { type: 'has_many', foreignKey: 'product_id' },
  };

  @text('name') name: string;
  @text('subtitle') subtitle?: string;
  @text('description') description?: string;
  @field('price') price: number;
  @text('image_url') imageUrl?: string;
  @field('rating') rating: number;
  @field('rating_count') ratingCount: number;
  @text('type') type: string;
  @field('category_id') categoryId: string;
  @field('is_promo') isPromo: boolean;
  @date('created_at') createdAt: Date;

  @relation('categories', 'category_id') category: Relation<Category>;
  @children('favorites') favorites: Query<Favorite>;
  @children('order_items') orderItems: Query<OrderItem>;
}
