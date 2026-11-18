import { useQuery } from '@tanstack/react-query';

import { CoffeeKind, getCoffees } from '@/services/coffee.service';

export function useCoffees(kind: CoffeeKind) {
  return useQuery({
    queryKey: ['coffees', kind],
    queryFn: () => getCoffees(kind),
  });
}
