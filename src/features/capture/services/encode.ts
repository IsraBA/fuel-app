import { readAsStringAsync, getInfoAsync } from 'expo-file-system/legacy';
import type { CapturedPhoto } from '../types';

/** The exact image sent to the AI: its base64 + the local uri to preview it. */
export interface EncodedPhoto {
  uri: string;
  base64: string;
  mimeType: string;
}

/** Photos are sent as-is (no resizing). Over this size we error out instead. */
const MAX_BYTES = 10 * 1024 * 1024;
export const IMAGE_TOO_LARGE = 'IMAGE_TOO_LARGE';

async function encodeOne(photo: CapturedPhoto): Promise<EncodedPhoto> {
  const info = await getInfoAsync(photo.uri);
  if (info.exists && info.size > MAX_BYTES) throw new Error(IMAGE_TOO_LARGE);
  const base64 = await readAsStringAsync(photo.uri, { encoding: 'base64' });
  return { uri: photo.uri, base64, mimeType: photo.mimeType };
}

/** Reads the photos' original bytes for upload (run during the loading phase). */
export function encodeForUpload(photos: CapturedPhoto[]): Promise<EncodedPhoto[]> {
  return Promise.all(photos.map(encodeOne));
}
