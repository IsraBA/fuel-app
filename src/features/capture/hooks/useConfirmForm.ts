import { useState } from 'react';
import { draftFuelEntrySchema } from '@/shared/schemas';
import type { DraftFuelEntry, ExtractionResult } from '@/shared/types';

export interface DraftFields {
  distanceKm: string;
  liters: string;
  price: string;
  filledAt: string;
}

const EMPTY: DraftFields = { distanceKm: '', liters: '', price: '', filledAt: '' };

/** Editable string fields for the confirm form, with parse + validation. */
export function useConfirmForm() {
  const [fields, setFields] = useState<DraftFields>(EMPTY);

  const setField = (key: keyof DraftFields, value: string) =>
    setFields((f) => ({ ...f, [key]: value }));

  const prefill = (result: ExtractionResult, filledAt: string) =>
    setFields({
      distanceKm: result.distanceKm?.toString() ?? '',
      liters: result.liters?.toString() ?? '',
      price: result.price?.toString() ?? '',
      filledAt,
    });

  /** Validated DraftFuelEntry, or null if any required field is missing/invalid. */
  const build = (): DraftFuelEntry | null => {
    const parsed = draftFuelEntrySchema.safeParse({
      distanceKm: Number(fields.distanceKm),
      liters: Number(fields.liters),
      price: Number(fields.price),
      filledAt: fields.filledAt,
    });
    return parsed.success ? parsed.data : null;
  };

  return { fields, setField, prefill, build };
}
