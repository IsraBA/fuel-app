import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { FuelEntry } from '@/shared/types';
import { listVehicles, listFuelEntries, deleteFuelEntry } from '@/shared/lib/supabase';
import { fuelKeys } from '@/shared/lib/query';

async function fetchEntries(): Promise<FuelEntry[]> {
  const vehicles = await listVehicles();
  return vehicles.length === 0 ? [] : listFuelEntries(vehicles[0].id);
}

/** All of the user's fill-ups, cached (no refetch flicker when switching tabs). */
export function useFuelEntries() {
  const qc = useQueryClient();
  const query = useQuery({ queryKey: fuelKeys.entries, queryFn: fetchEntries });

  const remove = async (id: string) => {
    await deleteFuelEntry(id);
    await qc.invalidateQueries({ queryKey: fuelKeys.entries });
    await qc.invalidateQueries({ queryKey: fuelKeys.history });
  };

  return {
    entries: query.data ?? [],
    loading: query.isPending,
    error: query.isError,
    refreshing: query.isRefetching,
    reload: () => query.refetch(),
    remove,
  };
}
