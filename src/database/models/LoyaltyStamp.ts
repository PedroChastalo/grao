import { Model } from '@nozbe/watermelondb';
import { date, field } from '@nozbe/watermelondb/decorators';

export class LoyaltyStamp extends Model {
  static table = 'loyalty_stamps';

  @field('order_id') orderId?: string;
  @date('created_at') createdAt: Date;
}
