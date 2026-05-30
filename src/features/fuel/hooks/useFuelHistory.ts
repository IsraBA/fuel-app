import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { listVehicles, listFuelEntriesPage, deleteFuelEntry } from '@/shared/lib/supabase';
import { fuelKeys } from '@/shared/lib/query';

const PAGE_SIZE = 20;

async function fetchPage(offset: number) {
  const vehicles = await listVehicles();
  return vehicles.length === 0 ? [] : listFuelEntriesPage(vehicles[0].id, offset, PAGE_SIZE);
}

/** Paginated fill-ups for the History screen (infinite scroll), cached. */
export function useFuelHistory() {
  const qc = useQueryClient();
  const query = useInfiniteQuery({
    queryKey: fuelKeys.history,
    queryFn: ({ pageParam }) => fetchPage(pageParam),
    initialPageParam: 0,
    getNextPageParam: (last, pages) =>
      last.length < PAGE_SIZE ? undefined : pages.flat().length,
  });

  const loadMore = () => {
    if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
  };

  const remove = async (id: string) => {
    await deleteFuelEntry(id);
    await qc.invalidateQueries({ queryKey: fuelKeys.history });
    await qc.invalidateQueries({ queryKey: fuelKeys.entries });
  };

  return {
    entries: query.data?.pages.flat() ?? [],
    loading: query.isPending,
    error: query.isError,
    refreshing: query.isRefetching,
    reload: () => query.refetch(),
    loadMore,
    remove,
  };
}
