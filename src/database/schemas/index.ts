import { appSchema } from '@nozbe/watermelondb';

import { catalogSchemas } from './catalog';
import { orderSchemas } from './orders';
import { storeSchemas } from './stores';

export const schema = appSchema({
  version: 2,
  tables: [...catalogSchemas, ...orderSchemas, ...storeSchemas],
});
