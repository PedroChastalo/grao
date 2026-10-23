import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 min
      gcTime: 1000 * 60 * 60 * 24, // 24h em cache
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// Persiste o cache do React Query no AsyncStorage (funciona offline).
export const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: '@grao/react-query',
});
