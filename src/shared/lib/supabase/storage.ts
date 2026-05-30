import { supabase } from './client';
import { STORAGE_BUCKET } from '@/shared/constants';

/** Uploads a photo to the user's private folder; returns the storage path. */
export async function uploadPhoto(
  userId: string,
  fileName: string,
  bytes: ArrayBuffer,
  contentType: string,
): Promise<string> {
  const path = `${userId}/${fileName}`;
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, bytes, { contentType, upsert: false });
  if (error) throw error;
  return path;
}

/** Creates a temporary signed URL to display a stored photo (bucket is private). */
export async function getPhotoUrl(path: string, expiresInSec = 3600): Promise<string> {
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .createSignedUrl(path, expiresInSec);
  if (error) throw error;
  return data.signedUrl;
}
