import { supabase } from './client';
import { EXTRACT_FUNCTION } from '@/shared/constants';
import { extractionResultSchema } from '@/shared/schemas';
import type { ExtractionResult } from '@/shared/types';

/** A photo to send for AI extraction. */
export interface PhotoPayload {
  base64: string;
  mimeType: string;
}

const EMPTY: ExtractionResult = { distanceKm: null, liters: null, price: null };

/**
 * Invokes the extract-fuel-data Edge Function (which calls the AI provider).
 * Output is validated again on the client (defense in depth); invalid → empty,
 * so the user simply fills the fields in.
 */
export async function extractFuelData(
  images: PhotoPayload[],
): Promise<ExtractionResult> {
  const { data, error } = await supabase.functions.invoke(EXTRACT_FUNCTION, {
    body: { images },
  });
  if (error) throw new Error(await describeFunctionError(error));
  const parsed = extractionResultSchema.safeParse(data);
  return parsed.success ? parsed.data : EMPTY;
}

/** FunctionsHttpError carries the Response in `context`; read its body for detail. */
async function describeFunctionError(error: unknown): Promise<string> {
  const context = (error as { context?: Response }).context;
  if (context && typeof context.text === 'function') {
    const body = await context.text().catch(() => '');
    if (body) return body;
  }
  return error instanceof Error ? error.message : String(error);
}

