import * as ImagePicker from 'expo-image-picker';
import type { CapturedPhoto } from '../types';
import { parseExifDate } from './date';

const OPTS: ImagePicker.ImagePickerOptions = {
  base64: true,
  quality: 0.6,
  exif: true,
  mediaTypes: ['images'],
};

function toPhoto(result: ImagePicker.ImagePickerResult): CapturedPhoto | null {
  const asset = result.canceled ? null : result.assets[0];
  if (!asset) return null;
  return {
    uri: asset.uri,
    base64: asset.base64 ?? '',
    mimeType: asset.mimeType ?? 'image/jpeg',
    takenAt: parseExifDate(asset.exif),
  };
}

/** Opens the camera (throws 'permission' if denied). */
export async function takePhoto(): Promise<CapturedPhoto | null> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) throw new Error('permission');
  return toPhoto(await ImagePicker.launchCameraAsync(OPTS));
}

/** Opens the gallery (the modern Android picker needs no permission). */
export async function pickPhoto(): Promise<CapturedPhoto | null> {
  return toPhoto(await ImagePicker.launchImageLibraryAsync(OPTS));
}
