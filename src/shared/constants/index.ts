/** Project-wide constants. No magic numbers/strings elsewhere in the code. */

/** Number of fill-ups required before trend charts unlock. */
export const MIN_FILLUPS_FOR_TRENDS = 3;

/** Supabase table names (DB uses snake_case; mapping happens in the data layer). */
export const TABLES = {
  vehicles: 'vehicles',
  fuelEntries: 'fuel_entries',
} as const;

/** Supabase Storage bucket for fill-up photos. */
export const STORAGE_BUCKET = 'fuel-photos';

/** Name of the Edge Function that runs AI extraction. */
export const EXTRACT_FUNCTION = 'extract-fuel-data';

/** Radius (meters) around a gas station that triggers the capture reminder. */
export const GEOFENCE_RADIUS_METERS = 120;

/** Default vehicle name created on first save (rename in vehicle settings later). */
export const DEFAULT_VEHICLE_NAME = 'My car';
