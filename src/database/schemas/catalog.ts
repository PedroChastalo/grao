import { tableSchema } from '@nozbe/watermelondb';

// Tabelas do catálogo: categorias, produtos e favoritos.
export const catalogSchemas = [
  tableSchema({
    name: 'categories',
    columns: [
      { name: 'name', type: 'string' },
      { name: 'slug', type: 'string', isIndexed: true },
      { name: 'sort', type: 'number' },
    ],
  }),
  tableSchema({
    name: 'products',
    columns: [
      { name: 'name', type: 'string' },
      { name: 'subtitle', type: 'string', isOptional: true },
      { name: 'description', type: 'string', isOptional: true },
      { name: 'price', type: 'number' },
      { name: 'image_url', type: 'string', isOptional: true },
      { name: 'rating', type: 'number' },
      { name: 'rating_count', type: 'number' },
      { name: 'type', type: 'string' },
      { name: 'category_id', type: 'string', isIndexed: true },
      { name: 'is_promo', type: 'boolean' },
      { name: 'created_at', type: 'number' },
    ],
  }),
  tableSchema({
    name: 'favorites',
    columns: [
      { name: 'product_id', type: 'string', isIndexed: true },
      { name: 'created_at', type: 'number' },
    ],
  }),
];
