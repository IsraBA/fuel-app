/** A photo captured or picked for a fill-up. */
export interface CapturedPhoto {
  uri: string;
  base64: string;
  mimeType: string;
  /** ISO timestamp from EXIF, or null if unavailable. */
  takenAt: string | null;
}

export type PhotoSlotKey = 'odometer' | 'pump';
