import { z } from 'zod';

/**
 * Single source of truth for the fuel data contract.
 * Types are inferred from these schemas (see src/shared/types) so the shape
 * is defined exactly once and validated at every boundary (AI output, forms, DB).
 */

/**
 * Raw result the AI returns from the two photos.
 * Any field may be null when not confidently detected → empty input → user fills it.
 * Note: date is NOT extracted by the AI (it comes from EXIF / now).
 */
export const extractionResultSchema = z.object({
  distanceKm: z.number().positive().nullable(),
  liters: z.number().positive().nullable(),
  price: z.number().positive().nullable(),
});

/**
 * The values the user confirms/edits before saving.
 * All required and positive; date is always resolved (EXIF or now).
 */
export const draftFuelEntrySchema = z.object({
  distanceKm: z.number().positive(),
  liters: z.number().positive(),
  price: z.number().positive(),
  filledAt: z.iso.datetime(),
});

/** A persisted fill-up (the app-side camelCase shape). */
export const fuelEntrySchema = draftFuelEntrySchema.extend({
  id: z.uuid(),
  vehicleId: z.uuid(),
  userId: z.uuid(),
  odometerPhotoUrl: z.url().nullable(),
  pumpPhotoUrl: z.url().nullable(),
  note: z.string().nullable(),
  createdAt: z.iso.datetime(),
});
