import { api } from './api';

export type CoffeeKind = 'hot' | 'iced';

export type ApiCoffee = {
  id: number;
  title: string;
  description: string;
  ingredients: string[];
  image: string;
};

export async function getCoffees(kind: CoffeeKind): Promise<ApiCoffee[]> {
  const { data } = await api.get<ApiCoffee[]>(`/coffee/${kind}`);
  return data;
}
