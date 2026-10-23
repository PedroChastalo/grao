import { tableSchema } from '@nozbe/watermelondb';

// Tabelas de pedidos: pedido, itens do pedido e carimbos de fidelidade.
export const orderSchemas = [
  tableSchema({
    name: 'orders',
    columns: [
      { name: 'code', type: 'string' },
      { name: 'status', type: 'string', isIndexed: true },
      { name: 'mode', type: 'string' },
      { name: 'subtotal', type: 'number' },
      { name: 'delivery_fee', type: 'number' },
      { name: 'discount', type: 'number' },
      { name: 'total', type: 'number' },
      { name: 'address', type: 'string', isOptional: true },
      { name: 'payment_method', type: 'string' },
      { name: 'note', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
    ],
  }),
  tableSchema({
    name: 'order_items',
    columns: [
      { name: 'order_id', type: 'string', isIndexed: true },
      { name: 'product_id', type: 'string', isIndexed: true },
      { name: 'product_name', type: 'string' },
      { name: 'size', type: 'string' },
      { name: 'quantity', type: 'number' },
      { name: 'unit_price', type: 'number' },
    ],
  }),
  tableSchema({
    name: 'loyalty_stamps',
    columns: [
      { name: 'order_id', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
    ],
  }),
];
