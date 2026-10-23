import { useQuery } from '@tanstack/react-query';

import { CoffeeKind, getCoffees } from '@/services/coffee.service';

// Consome a API externa via React Query (com cache persistido no AsyncStorage).
export function useCoffees(kind: CoffeeKind) {
  return useQuery({
    queryKey: ['coffees', kind],
    queryFn: () => getCoffees(kind),
  });
}
