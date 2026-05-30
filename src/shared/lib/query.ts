import { QueryClient } from '@tanstack/react-query';

/** Shared query client: cached data survives tab switches (no refetch flicker). */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
});

/** Query keys for fuel data, used for fetching and cache invalidation. */
export const fuelKeys = {
  entries: ['fuelEntries'] as const,
  history: ['fuelHistory'] as const,
};
