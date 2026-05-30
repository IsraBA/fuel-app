import { readAsStringAsync } from 'expo-file-system/legacy';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import type { PhotoPayload } from '@/shared/lib/supabase';
import type { CapturedPhoto } from '../types';

// Send the original bytes untouched while under Groq's ~4MB-per-image limit;
// only shrink RESOLUTION (compress: 1 = no quality loss) when it doesn't fit.
const MAX_B64 = 3.8 * 1024 * 1024;
const FALLBACK_WIDTH = 1000;

async function resizeToFit(uri: string, originalWidth: number): Promise<string> {
  const start = Math.min(originalWidth || 3000, 3000);
  const widths = [...new Set([start, 2400, 2000, 1600, 1200].filter((w) => w <= start))];
  for (const width of widths) {
    const out = await manipulateAsync(uri, [{ resize: { width } }], {
      compress: 1,
      base64: true,
      format: SaveFormat.JPEG,
    });
    if ((out.base64 ?? '').length <= MAX_B64) return out.base64 ?? '';
  }
  const last = await manipulateAsync(uri, [{ resize: { width: FALLBACK_WIDTH } }], {
    compress: 1,
    base64: true,
    format: SaveFormat.JPEG,
  });
  return last.base64 ?? '';
}

async function encodeOne(photo: CapturedPhoto): Promise<PhotoPayload> {
  const original = await readAsStringAsync(photo.uri, { encoding: 'base64' });
  if (original.length <= MAX_B64) return { base64: original, mimeType: photo.mimeType };
  return { base64: await resizeToFit(photo.uri, photo.width), mimeType: 'image/jpeg' };
}

/** Produces upload payloads for the photos (the heavy step, run while loading). */
export function encodeForUpload(photos: CapturedPhoto[]): Promise<PhotoPayload[]> {
  return Promise.all(photos.map(encodeOne));
}
