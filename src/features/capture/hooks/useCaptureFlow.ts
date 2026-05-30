import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { DraftFuelEntry, ExtractionResult } from '@/shared/types';
import {
  extractFuelData,
  insertFuelEntry,
  getOrCreateDefaultVehicle,
} from '@/shared/lib/supabase';
import { fuelKeys } from '@/shared/lib/query';
import { useI18n } from '@/shared/i18n';
import { resolveFilledAt } from '../services/date';
import { encodeForUpload, IMAGE_TOO_LARGE, type EncodedPhoto } from '../services/encode';
import type { CapturedPhoto } from '../types';
import type { useConfirmForm } from './useConfirmForm';

type Phase = 'collect' | 'analyzing' | 'confirm';
const EMPTY: ExtractionResult = { distanceKm: null, liters: null, price: null };

/** Drives the capture phases: collect → analyze (AI) → confirm → save. */
export function useCaptureFlow(form: ReturnType<typeof useConfirmForm>) {
  const { t } = useI18n();
  const qc = useQueryClient();
  const [phase, setPhase] = useState<Phase>('collect');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<EncodedPhoto[]>([]);

  // Both photos go to the AI together, unlabeled — it extracts all fields.
  // Encoding runs here (after the loader shows), not during photo selection.
  const analyze = async (captured: CapturedPhoto[]) => {
    setPhase('analyzing');
    setError(null);
    try {
      const encoded = await encodeForUpload(captured);
      setPhotos(encoded); // preview shows exactly what was sent to the AI
      const payload = encoded.map((e) => ({ base64: e.base64, mimeType: e.mimeType }));
      form.prefill(await extractFuelData(payload), resolveFilledAt(captured));
      setPhase('confirm');
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      if (message === IMAGE_TOO_LARGE) {
        setError(t('capture.imageTooLarge'));
        setPhase('collect'); // stay on the buttons screen, don't fall to manual
        return;
      }
      console.warn('extract-fuel-data failed', e);
      setError(message);
      form.prefill(EMPTY, resolveFilledAt(captured));
      setPhase('confirm');
    }
  };

  const manual = () => {
    setPhotos([]);
    form.prefill(EMPTY, new Date().toISOString());
    setPhase('confirm');
  };

  const back = () => {
    setError(null);
    setPhase('collect');
  };

  const save = async (draft: DraftFuelEntry, onDone: () => void) => {
    setSaving(true);
    try {
      const vehicleId = await getOrCreateDefaultVehicle();
      await insertFuelEntry({ ...draft, vehicleId });
      await qc.invalidateQueries({ queryKey: fuelKeys.entries });
      await qc.invalidateQueries({ queryKey: fuelKeys.history });
      onDone();
    } finally {
      setSaving(false);
    }
  };

  return { phase, saving, error, photos, analyze, manual, back, save };
}
