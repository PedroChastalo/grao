import { Q } from '@nozbe/watermelondb';

import { Category, Favorite, Product, database } from '@/database';

const productsCol = () => database.get<Product>('products');
const categoriesCol = () => database.get<Category>('categories');
const favoritesCol = () => database.get<Favorite>('favorites');

export async function getCategories(): Promise<Category[]> {
  return categoriesCol().query(Q.sortBy('sort', Q.asc)).fetch();
}

export async function getProducts(categoryId?: string): Promise<Product[]> {
  const filters =
    categoryId && categoryId !== 'all' ? [Q.where('category_id', categoryId)] : [];
  return productsCol().query(...filters).fetch();
}

export async function getProductById(id: string): Promise<Product> {
  return productsCol().find(id);
}

export async function searchProducts(term: string): Promise<Product[]> {
  const q = `%${term}%`;
  return productsCol()
    .query(Q.where('name', Q.like(Q.sanitizeLikeString(q))))
    .fetch();
}

export async function getFavorites(): Promise<Favorite[]> {
  return favoritesCol().query(Q.sortBy('created_at', Q.desc)).fetch();
}

export async function isFavorite(productId: string): Promise<boolean> {
  const rows = await favoritesCol().query(Q.where('product_id', productId)).fetch();
  return rows.length > 0;
}

// Alterna o favorito: cria se não existir, remove se já existir.
export async function toggleFavorite(productId: string): Promise<boolean> {
  const existing = await favoritesCol().query(Q.where('product_id', productId)).fetch();
  let nowFavorite = false;

  await database.write(async () => {
    if (existing.length > 0) {
      await existing[0].markAsDeleted();
      nowFavorite = false;
    } else {
      await favoritesCol().create((f) => {
        f.productId = productId;
        f.createdAt = new Date();
      });
      nowFavorite = true;
    }
  });

  return nowFavorite;
}
