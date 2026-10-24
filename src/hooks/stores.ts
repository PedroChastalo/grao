import { Q } from '@nozbe/watermelondb';

import { Store, database } from '@/database';

import { useObservable } from './useObservable';

export function useStores(): Store[] {
  return useObservable(
    () => database.get<Store>('stores').query(Q.sortBy('created_at', Q.desc)).observe(),
    [],
    [],
  );
}
