/** A photo captured or picked for a fill-up (metadata only; base64 is produced
 * later, during the analyzing phase, so the UI never blocks on encoding). */
export interface CapturedPhoto {
  uri: string;
  width: number;
  mimeType: string;
  /** ISO timestamp from EXIF, or null if unavailable. */
  takenAt: string | null;
}

export type PhotoSlotKey = 'odometer' | 'pump';
