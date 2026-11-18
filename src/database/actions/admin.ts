import { Q } from '@nozbe/watermelondb';

import { Category, Favorite, OrderItem, Product, database } from '@/database';

export type ProductInput = {
  name: string;
  subtitle?: string;
  description?: string;
  price: number;
  categoryId: string;
  type: string;
  rating?: number;
  ratingCount?: number;
  isPromo?: boolean;
};

export type CategoryInput = {
  name: string;
  sort: number;
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function applyProduct(row: Product, input: ProductInput) {
  row.name = input.name;
  row.subtitle = input.subtitle;
  row.description = input.description;
  row.price = input.price;
  row.categoryId = input.categoryId;
  row.type = input.type;
  row.isPromo = input.isPromo ?? false;
}

export async function createProduct(input: ProductInput): Promise<void> {
  await database.write(async () => {
    await database.get<Product>('products').create((row) => {
      applyProduct(row, input);
      row.rating = input.rating ?? 4.5;
      row.ratingCount = input.ratingCount ?? 0;
      row.createdAt = new Date();
    });
  });
}

export async function updateProduct(id: string, input: ProductInput): Promise<void> {
  const product = await database.get<Product>('products').find(id);
  await database.write(async () => {
    await product.update((row) => {
      applyProduct(row, input);
      if (input.rating != null) row.rating = input.rating;
      if (input.ratingCount != null) row.ratingCount = input.ratingCount;
    });
  });
}

export async function deleteProduct(id: string): Promise<void> {
  const product = await database.get<Product>('products').find(id);
  const favorites = await database
    .get<Favorite>('favorites')
    .query(Q.where('product_id', id))
    .fetch();
  const items = await database
    .get<OrderItem>('order_items')
    .query(Q.where('product_id', id))
    .fetch();

  await database.write(async () => {
    await product.markAsDeleted();
    await Promise.all([
      ...favorites.map((f) => f.markAsDeleted()),
      ...items.map((i) => i.markAsDeleted()),
    ]);
  });
}

export async function createCategory(input: CategoryInput): Promise<void> {
  await database.write(async () => {
    await database.get<Category>('categories').create((row) => {
      row.name = input.name;
      row.slug = slugify(input.name);
      row.sort = input.sort;
    });
  });
}

export async function updateCategory(id: string, input: CategoryInput): Promise<void> {
  const category = await database.get<Category>('categories').find(id);
  await database.write(async () => {
    await category.update((row) => {
      row.name = input.name;
      row.slug = slugify(input.name);
      row.sort = input.sort;
    });
  });
}

export async function deleteCategory(id: string): Promise<void> {
  const linkedProducts = await countProductsByCategory(id);
  if (linkedProducts > 0) {
    throw new Error(
      `Essa categoria tem ${linkedProducts} produto(s) vinculado(s). Mova ou exclua-os antes.`,
    );
  }

  const category = await database.get<Category>('categories').find(id);
  await database.write(async () => {
    await category.markAsDeleted();
  });
}

export async function countProductsByCategory(categoryId: string): Promise<number> {
  return database
    .get<Product>('products')
    .query(Q.where('category_id', categoryId))
    .fetchCount();
}
