import { useEffect, useState } from 'react';

import { seedIfEmpty } from '@/database/seed';

// Prepara o app antes de renderizar a navegação (popula o banco na 1ª vez).
export function useBootstrap(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    seedIfEmpty()
      .catch((error) => console.error('Falha no seed inicial:', error))
      .finally(() => {
        if (mounted) setReady(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return ready;
}
