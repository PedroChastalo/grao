import { useEffect, useState } from 'react';
import type { Observable } from 'rxjs';

// Assina um Observable do WatermelonDB e devolve sempre o último valor emitido.
export function useObservable<T>(
  factory: () => Observable<T>,
  deps: unknown[],
  initial: T,
): T {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    const subscription = factory().subscribe(setValue);
    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return value;
}
