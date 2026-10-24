import { Model } from '@nozbe/watermelondb';
import { date, field, text } from '@nozbe/watermelondb/decorators';

export class Store extends Model {
  static table = 'stores';

  @text('name') name: string;
  @text('address') address?: string;
  @text('phone') phone?: string;
  @text('hours') hours?: string;
  @field('latitude') latitude?: number;
  @field('longitude') longitude?: number;
  @field('active') active: boolean;
  @date('created_at') createdAt: Date;
}
