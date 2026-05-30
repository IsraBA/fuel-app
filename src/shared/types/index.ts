import type { z } from 'zod';
import type {
  extractionResultSchema,
  draftFuelEntrySchema,
  fuelEntrySchema,
  vehicleSchema,
  fuelTypeSchema,
} from '@/shared/schemas';

/**
 * Domain types — inferred from the Zod schemas so there is a single source of
 * truth. Never redefine these shapes by hand; change the schema instead.
 */

export type ExtractionResult = z.infer<typeof extractionResultSchema>;
export type DraftFuelEntry = z.infer<typeof draftFuelEntrySchema>;
export type FuelEntry = z.infer<typeof fuelEntrySchema>;
export type Vehicle = z.infer<typeof vehicleSchema>;
export type FuelType = z.infer<typeof fuelTypeSchema>;

/** Result of the per-fill-up calculations (derived, never stored). */
export interface FillUpMetrics {
  kmPerLiter: number;
  litersPer100km: number;
  pricePerLiter: number;
  costPerKm: number;
}
