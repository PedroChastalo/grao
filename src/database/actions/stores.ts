import { Q } from '@nozbe/watermelondb';

import { Store, database } from '@/database';

export type StoreInput = {
  name: string;
  address?: string;
  phone?: string;
  hours?: string;
  latitude?: number;
  longitude?: number;
  active: boolean;
};

const storesCol = () => database.get<Store>('stores');

function applyStore(row: Store, input: StoreInput) {
  row.name = input.name;
  row.address = input.address;
  row.phone = input.phone;
  row.hours = input.hours;
  row.latitude = input.latitude;
  row.longitude = input.longitude;
  row.active = input.active;
}

export async function getStores(): Promise<Store[]> {
  return storesCol().query(Q.sortBy('created_at', Q.desc)).fetch();
}

export async function getStoreById(id: string): Promise<Store> {
  return storesCol().find(id);
}

export async function createStore(input: StoreInput): Promise<void> {
  await database.write(async () => {
    await storesCol().create((row) => {
      applyStore(row, input);
      row.createdAt = new Date();
    });
  });
}

export async function updateStore(id: string, input: StoreInput): Promise<void> {
  const store = await storesCol().find(id);
  await database.write(async () => {
    await store.update((row) => applyStore(row, input));
  });
}

export async function deleteStore(id: string): Promise<void> {
  const store = await storesCol().find(id);
  await database.write(async () => {
    await store.markAsDeleted();
  });
}
