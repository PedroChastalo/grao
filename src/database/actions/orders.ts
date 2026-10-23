import { Q } from '@nozbe/watermelondb';

import { LoyaltyStamp, Order, OrderItem, database } from '@/database';

export type OrderMode = 'delivery' | 'pickup';
export type OrderStatus = 'pendente' | 'preparando' | 'a_caminho' | 'entregue';

export type CartLine = {
  productId: string;
  productName: string;
  size: string;
  quantity: number;
  unitPrice: number;
};

export type CreateOrderInput = {
  mode: OrderMode;
  address?: string;
  paymentMethod: string;
  note?: string;
  deliveryFee: number;
  discount: number;
  lines: CartLine[];
};

const ordersCol = () => database.get<Order>('orders');
const itemsCol = () => database.get<OrderItem>('order_items');
const stampsCol = () => database.get<LoyaltyStamp>('loyalty_stamps');

function generateCode(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `GR-${n}`;
}

// Cria o pedido + seus itens + 1 carimbo de fidelidade, tudo em uma transação.
export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const subtotal = input.lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const total = Math.max(0, subtotal + input.deliveryFee - input.discount);

  let created!: Order;

  await database.write(async () => {
    created = await ordersCol().create((o) => {
      o.code = generateCode();
      o.status = 'pendente';
      o.mode = input.mode;
      o.subtotal = subtotal;
      o.deliveryFee = input.deliveryFee;
      o.discount = input.discount;
      o.total = total;
      o.address = input.address;
      o.paymentMethod = input.paymentMethod;
      o.note = input.note;
      o.createdAt = new Date();
    });

    const itemBuilders = input.lines.map((l) =>
      itemsCol().prepareCreate((it) => {
        it.orderId = created.id;
        it.productId = l.productId;
        it.productName = l.productName;
        it.size = l.size;
        it.quantity = l.quantity;
        it.unitPrice = l.unitPrice;
      }),
    );

    const stamp = stampsCol().prepareCreate((s) => {
      s.orderId = created.id;
      s.createdAt = new Date();
    });

    await database.batch(...itemBuilders, stamp);
  });

  return created;
}

export async function getOrders(): Promise<Order[]> {
  return ordersCol().query(Q.sortBy('created_at', Q.desc)).fetch();
}

export async function getOrderById(id: string): Promise<Order> {
  return ordersCol().find(id);
}

export async function getOrderItems(orderId: string): Promise<OrderItem[]> {
  return itemsCol().query(Q.where('order_id', orderId)).fetch();
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  const order = await ordersCol().find(orderId);
  await database.write(async () => {
    await order.update((o) => {
      o.status = status;
    });
  });
}

export async function getLoyaltyCount(): Promise<number> {
  return stampsCol().query().fetchCount();
}
