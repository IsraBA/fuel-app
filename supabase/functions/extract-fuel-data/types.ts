/** A photo sent for extraction, as base64 + its mime type. */
export interface ImageInput {
  base64: string;
  mimeType: string;
}

/** What every AI adapter must return. Null = not confidently detected. */
export interface ExtractionResult {
  distanceKm: number | null;
  liters: number | null;
  price: number | null;
}

/**
 * The single contract every provider adapter implements.
 * Swapping providers means writing one of these and changing one import in
 * index.ts — nothing else in the system changes.
 */
export type FuelExtractor = (images: ImageInput[]) => Promise<ExtractionResult>;
