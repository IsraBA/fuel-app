import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import type { FuelEntry } from '@/shared/types';
import { listVehicles, listFuelEntries, deleteFuelEntry } from '@/shared/lib/supabase';

/** Loads the user's fill-ups (for their first vehicle) and refetches on focus. */
export function useFuelEntries() {
  const [entries, setEntries] = useState<FuelEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const vehicles = await listVehicles();
      setEntries(vehicles.length === 0 ? [] : await listFuelEntries(vehicles[0].id));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(
    async (id: string) => {
      await deleteFuelEntry(id);
      await load();
    },
    [load],
  );

  // Refetch whenever the screen regains focus (e.g. after saving a fill-up).
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  return { entries, loading, error, reload: load, remove };
}
