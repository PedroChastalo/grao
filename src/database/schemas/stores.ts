import { tableSchema } from '@nozbe/watermelondb';

// Tabela de lojas/unidades da cafeteria (gerenciada na área de admin).
export const storeSchemas = [
  tableSchema({
    name: 'stores',
    columns: [
      { name: 'name', type: 'string' },
      { name: 'address', type: 'string', isOptional: true },
      { name: 'phone', type: 'string', isOptional: true },
      { name: 'hours', type: 'string', isOptional: true },
      { name: 'latitude', type: 'number', isOptional: true },
      { name: 'longitude', type: 'number', isOptional: true },
      { name: 'active', type: 'boolean' },
      { name: 'created_at', type: 'number' },
    ],
  }),
];
