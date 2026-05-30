import { z } from 'zod';

/** Supported fuel types. */
export const fuelTypeSchema = z.enum([
  'gasoline',
  'diesel',
  'electric',
  'hybrid',
  'other',
]);

/** A vehicle owned by the user. Multi-vehicle is supported from day one. */
export const vehicleSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  name: z.string().min(1),
  make: z.string().nullable(),
  model: z.string().nullable(),
  year: z.number().int().nullable(),
  fuelType: fuelTypeSchema.nullable(),
  /** Manufacturer-rated efficiency, for the "you vs. spec" comparison feature. */
  manufacturerKmPerLiter: z.number().positive().nullable(),
  createdAt: z.iso.datetime(),
});
