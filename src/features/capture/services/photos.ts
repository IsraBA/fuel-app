import * as ImagePicker from 'expo-image-picker';
import type { CapturedPhoto } from '../types';
import { parseExifDate } from './date';

const OPTS: ImagePicker.ImagePickerOptions = {
  base64: true,
  quality: 0.6,
  exif: true,
  mediaTypes: ['images'],
};

function assetToPhoto(asset: ImagePicker.ImagePickerAsset): CapturedPhoto {
  return {
    uri: asset.uri,
    base64: asset.base64 ?? '',
    mimeType: asset.mimeType ?? 'image/jpeg',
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
  return result.canceled ? [] : result.assets.slice(0, 2).map(assetToPhoto);
}

/** Opens the camera twice in a row (throws 'permission' if denied). */
export async function takeTwoPhotos(): Promise<CapturedPhoto[]> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) throw new Error('permission');
  const photos: CapturedPhoto[] = [];
  for (let i = 0; i < 2; i += 1) {
    const result = await ImagePicker.launchCameraAsync(OPTS);
    if (result.canceled) break;
    photos.push(assetToPhoto(result.assets[0]));
  }
  return photos;
}
