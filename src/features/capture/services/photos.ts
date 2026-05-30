import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import type { CapturedPhoto } from '../types';
import { parseExifDate } from './date';

// Bound the resolution so digits stay sharp while the payload stays under
// Groq's ~4MB-per-image limit (and matches the model's working resolution).
const MAX_WIDTH = 1600;

const OPTS: ImagePicker.ImagePickerOptions = {
  quality: 1,
  exif: true,
  mediaTypes: ['images'],
};

/** Downscales to MAX_WIDTH at high quality and returns base64 JPEG. */
async function toBase64(uri: string): Promise<string> {
  const result = await manipulateAsync(uri, [{ resize: { width: MAX_WIDTH } }], {
    compress: 0.9,
    base64: true,
    format: SaveFormat.JPEG,
  });
  return result.base64 ?? '';
}

async function assetToPhoto(asset: ImagePicker.ImagePickerAsset): Promise<CapturedPhoto> {
  return {
    uri: asset.uri,
    base64: await toBase64(asset.uri),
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
