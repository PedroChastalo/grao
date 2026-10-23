import { appSchema } from '@nozbe/watermelondb';

import { catalogSchemas } from './catalog';
import { orderSchemas } from './orders';

export const schema = appSchema({
  version: 1,
  tables: [...catalogSchemas, ...orderSchemas],
});
