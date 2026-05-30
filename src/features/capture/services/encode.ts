import { readAsStringAsync } from 'expo-file-system/legacy';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import type { CapturedPhoto } from '../types';

/** The exact image sent to the AI: its base64 + the local uri to preview it. */
export interface EncodedPhoto {
  uri: string;
  base64: string;
  mimeType: string;
}

// Send the original bytes untouched while under Groq's ~4MB-per-image limit;
// only shrink RESOLUTION (compress: 1 = no quality loss) when it doesn't fit.
const MAX_B64 = 3.8 * 1024 * 1024;
const WIDTHS = [3000, 2400, 2000, 1600, 1200, 1000];

async function resizeToFit(uri: string, originalWidth: number) {
  const cap = Math.min(originalWidth || 3000, 3000);
  const candidates = WIDTHS.filter((w) => w <= cap);
  for (const width of candidates) {
    const out = await manipulateAsync(uri, [{ resize: { width } }], {
      compress: 1,
      base64: true,
      format: SaveFormat.JPEG,
    });
    if ((out.base64 ?? '').length <= MAX_B64) return { uri: out.uri, base64: out.base64 ?? '' };
  }
  const last = candidates[candidates.length - 1] ?? 1000;
  const out = await manipulateAsync(uri, [{ resize: { width: last } }], {
    compress: 1,
    base64: true,
    format: SaveFormat.JPEG,
  });
  return { uri: out.uri, base64: out.base64 ?? '' };
}

async function encodeOne(photo: CapturedPhoto): Promise<EncodedPhoto> {
  const original = await readAsStringAsync(photo.uri, { encoding: 'base64' });
  if (original.length <= MAX_B64) {
    return { uri: photo.uri, base64: original, mimeType: photo.mimeType };
  }
  const resized = await resizeToFit(photo.uri, photo.width);
  return { uri: resized.uri, base64: resized.base64, mimeType: 'image/jpeg' };
}

/** Produces upload payloads (+ preview uris). The heavy step, run while loading. */
export function encodeForUpload(photos: CapturedPhoto[]): Promise<EncodedPhoto[]> {
  return Promise.all(photos.map(encodeOne));
}
