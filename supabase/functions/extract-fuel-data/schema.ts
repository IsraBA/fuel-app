import { z } from 'npm:zod@^4';

/**
 * Boundary validation for AI output. Mirrors the app's extractionResultSchema.
 * (The app runs on React Native and this on Deno, so the contract is duplicated
 * here intentionally — keep the two in sync if the shape changes.)
 */
export const extractionResultSchema = z.object({
  distanceKm: z.number().positive().nullable(),
  liters: z.number().positive().nullable(),
  price: z.number().positive().nullable(),
});

/** Safe empty result returned when the AI output fails validation. */
export const EMPTY_RESULT = { distanceKm: null, liters: null, price: null };
