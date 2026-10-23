import { Q } from '@nozbe/watermelondb';
import { of } from 'rxjs';

import { Category, Favorite, Product, database } from '@/database';

import { useObservable } from './useObservable';

export function useCategories(): Category[] {
  return useObservable(
    () => database.get<Category>('categories').query(Q.sortBy('sort', Q.asc)).observe(),
    [],
    [],
  );
}

export function useProducts(categoryId: string, search = ''): Product[] {
  return useObservable(
    () => {
      const filters = [];
      if (categoryId && categoryId !== 'all') {
        filters.push(Q.where('category_id', categoryId));
      }
      if (search.trim()) {
        filters.push(Q.where('name', Q.like(`%${Q.sanitizeLikeString(search)}%`)));
      }
      return database.get<Product>('products').query(...filters).observe();
    },
    [categoryId, search],
    [],
  );
}

export function useFavoriteIds(): string[] {
  const favorites = useObservable<Favorite[]>(
    () => database.get<Favorite>('favorites').query().observe(),
    [],
    [],
  );
  return favorites.map((f) => f.productId);
}

export function useFavoriteProducts(): Product[] {
  const ids = useFavoriteIds();
  const key = ids.join(',');
  return useObservable(
    () =>
      ids.length
        ? database.get<Product>('products').query(Q.where('id', Q.oneOf(ids))).observe()
        : of([]),
    [key],
    [],
  );
}

export function useIsFavorite(productId: string): boolean {
  const count = useObservable(
    () =>
      database
        .get<Favorite>('favorites')
        .query(Q.where('product_id', productId))
        .observeCount(),
    [productId],
    0,
  );
  return count > 0;
}
