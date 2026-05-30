import { useState } from 'react';
import type { DraftFuelEntry, ExtractionResult } from '@/shared/types';
import {
  extractFuelData,
  insertFuelEntry,
  getOrCreateDefaultVehicle,
} from '@/shared/lib/supabase';
import { resolveFilledAt } from '../services/date';
import type { usePhotos } from './usePhotos';
import type { useConfirmForm } from './useConfirmForm';

type Phase = 'collect' | 'analyzing' | 'confirm';
const EMPTY: ExtractionResult = { distanceKm: null, liters: null, price: null };

/** Drives the capture phases: collect photos → analyze (AI) → confirm → save. */
export function useCaptureFlow(
  photos: ReturnType<typeof usePhotos>,
  form: ReturnType<typeof useConfirmForm>,
) {
  const [phase, setPhase] = useState<Phase>('collect');
  const [saving, setSaving] = useState(false);

  const analyze = async () => {
    if (!photos.odometer || !photos.pump) return;
    const imgs = [photos.odometer, photos.pump];
    setPhase('analyzing');
    const payload = imgs.map((p) => ({ base64: p.base64, mimeType: p.mimeType }));
    const result = await extractFuelData(payload).catch(() => EMPTY);
    form.prefill(result, resolveFilledAt(imgs));
    setPhase('confirm');
  };

  const save = async (draft: DraftFuelEntry, onDone: () => void) => {
    setSaving(true);
    try {
      const vehicleId = await getOrCreateDefaultVehicle();
      await insertFuelEntry({ ...draft, vehicleId });
      onDone();
    } finally {
      setSaving(false);
    }
  };

  return { phase, saving, analyze, save };
}
