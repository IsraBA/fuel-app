import type { CapturedPhoto } from '../types';

const EXIF_RE = /^(\d{4}):(\d{2}):(\d{2})\s+(\d{2}):(\d{2}):(\d{2})/;

/** Parses an EXIF date ("YYYY:MM:DD HH:MM:SS") to an ISO string, or null. */
export function parseExifDate(exif: unknown): string | null {
  const data = exif as Record<string, unknown> | null | undefined;
  const raw = data?.DateTimeOriginal ?? data?.DateTime;
  if (typeof raw !== 'string') return null;
  const m = raw.match(EXIF_RE);
  if (!m) return null;
  const [, y, mo, d, h, mi, s] = m.map(Number);
  const date = new Date(y, mo - 1, d, h, mi, s);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/**
 * The fill-up timestamp: the latest EXIF time among the photos, or — when none
 * is available (e.g. shot in-app or stripped metadata) — the current time.
 */
export function resolveFilledAt(photos: CapturedPhoto[]): string {
  const times = photos.map((p) => p.takenAt).filter((t): t is string => Boolean(t));
  if (times.length === 0) return new Date().toISOString();
  return times.sort()[times.length - 1];
}
