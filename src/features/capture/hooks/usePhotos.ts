import { useState } from 'react';
import type { CapturedPhoto, PhotoSlotKey } from '../types';

/** Holds the two captured photos (odometer + pump). */
export function usePhotos() {
  const [odometer, setOdometer] = useState<CapturedPhoto | null>(null);
  const [pump, setPump] = useState<CapturedPhoto | null>(null);

  const set = (slot: PhotoSlotKey, photo: CapturedPhoto | null) => {
    if (slot === 'odometer') setOdometer(photo);
    else setPump(photo);
  };

  return { odometer, pump, set, ready: Boolean(odometer && pump) };
}
