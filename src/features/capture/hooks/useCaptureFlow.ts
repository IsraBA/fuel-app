import { useState } from 'react';
import type { DraftFuelEntry, ExtractionResult } from '@/shared/types';
import {
  extractFuelData,
  insertFuelEntry,
  getOrCreateDefaultVehicle,
} from '@/shared/lib/supabase';
import { resolveFilledAt } from '../services/date';
import type { CapturedPhoto } from '../types';
import type { useConfirmForm } from './useConfirmForm';

type Phase = 'collect' | 'analyzing' | 'confirm';
const EMPTY: ExtractionResult = { distanceKm: null, liters: null, price: null };

/** Drives the capture phases: collect → analyze (AI) → confirm → save. */
export function useCaptureFlow(form: ReturnType<typeof useConfirmForm>) {
  const [phase, setPhase] = useState<Phase>('collect');
  const [saving, setSaving] = useState(false);

  // Both photos go to the AI together, unlabeled — it extracts all fields.
  const analyze = async (photos: CapturedPhoto[]) => {
    setPhase('analyzing');
    const payload = photos.map((p) => ({ base64: p.base64, mimeType: p.mimeType }));
    const result = await extractFuelData(payload).catch(() => EMPTY);
    form.prefill(result, resolveFilledAt(photos));
    setPhase('confirm');
  };

  const manual = () => {
    form.prefill(EMPTY, new Date().toISOString());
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

  return { phase, saving, analyze, manual, save };
}
