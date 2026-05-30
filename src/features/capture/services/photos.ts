import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import type { CapturedPhoto } from '../types';
import { parseExifDate } from './date';

// Send the original untouched while it fits Groq's ~4MB-per-image limit; only
// shrink RESOLUTION (never compress) when it doesn't. Quality is the priority.
const MAX_B64 = 3.8 * 1024 * 1024;
const FALLBACK_WIDTH = 1000;

const OPTS: ImagePicker.ImagePickerOptions = {
  base64: true,
  quality: 1,
  exif: true,
  mediaTypes: ['images'],
};

/** Reduces resolution (compress: 1 = no quality loss) until it fits the limit. */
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

async function assetToPhoto(asset: ImagePicker.ImagePickerAsset): Promise<CapturedPhoto> {
  const original = asset.base64 ?? '';
  const fits = original.length > 0 && original.length <= MAX_B64;
  return {
    uri: asset.uri,
    base64: fits ? original : await resizeToFit(asset.uri, asset.width),
    mimeType: fits ? (asset.mimeType ?? 'image/jpeg') : 'image/jpeg',
    takenAt: parseExifDate(asset.exif),
  };
}

/** Picks up to two photos from the gallery in a single selection. */
export async function pickTwoPhotos(): Promise<CapturedPhoto[]> {
  const result = await ImagePicker.launchImageLibraryAsync({
    ...OPTS,
    allowsMultipleSelection: true,
    selectionLimit: 2,
  });
  if (result.canceled) return [];
  return Promise.all(result.assets.slice(0, 2).map(assetToPhoto));
}

/** Opens the camera twice in a row (throws 'permission' if denied). */
export async function takeTwoPhotos(): Promise<CapturedPhoto[]> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) throw new Error('permission');
  const photos: CapturedPhoto[] = [];
  for (let i = 0; i < 2; i += 1) {
    const result = await ImagePicker.launchCameraAsync(OPTS);
    if (result.canceled) break;
    photos.push(await assetToPhoto(result.assets[0]));
  }
  return photos;
}
