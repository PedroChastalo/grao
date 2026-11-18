import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { Category, Favorite, LoyaltyStamp, Order, OrderItem, Product, Store } from './models';
import migrations from './migrations';
import { schema } from './schemas';

const adapter = new SQLiteAdapter({
  schema,
  migrations,
  jsi: false,
  dbName: 'grao',
  onSetUpError: (error) => {
    console.error('Falha ao inicializar o banco local:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [Category, Product, Favorite, Order, OrderItem, LoyaltyStamp, Store],
});

export async function resetDatabase() {
  await database.write(async () => {
    await database.unsafeResetDatabase();
  });
}

export * from './models';
