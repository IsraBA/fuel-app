import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import type { CapturedPhoto } from '../types';
import { parseExifDate } from './date';

// Keep the highest resolution that still fits Groq's ~4MB-per-image limit.
// Resolution is the lever (matters for OCR); compression stays light.
const MAX_B64 = 3.8 * 1024 * 1024;
const QUALITY = 0.92;
const FALLBACK_WIDTH = 1000;

const OPTS: ImagePicker.ImagePickerOptions = {
  quality: 1,
  exif: true,
  mediaTypes: ['images'],
};

async function encode(uri: string, width: number): Promise<string> {
  const result = await manipulateAsync(uri, [{ resize: { width } }], {
    compress: QUALITY,
    base64: true,
    format: SaveFormat.JPEG,
  });
  return result.base64 ?? '';
}

/** Encodes at the largest size (no upscaling) that fits under the size limit. */
async function toBase64(uri: string, originalWidth: number): Promise<string> {
  const start = Math.min(originalWidth || 3000, 3000);
  const widths = [...new Set([start, 2400, 2000, 1600, 1200].filter((w) => w <= start))];
  for (const width of widths) {
    const b64 = await encode(uri, width);
    if (b64.length <= MAX_B64) return b64;
  }
  return encode(uri, FALLBACK_WIDTH);
}

async function assetToPhoto(asset: ImagePicker.ImagePickerAsset): Promise<CapturedPhoto> {
  return {
    uri: asset.uri,
    base64: await toBase64(asset.uri, asset.width),
    mimeType: 'image/jpeg',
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
