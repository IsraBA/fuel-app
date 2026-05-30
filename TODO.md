# TODO / Future features

Parked ideas we don't want to forget.

## Locations (per fill-up) — full feature, design later

Goal: capture where each fill-up happened, and show a **PieChart of fill-up
locations** on Home.

Behavior discussed:
- **Upload from gallery:** if the photo's EXIF has GPS coordinates → use them.
  If not → leave the location field **empty**.
- **Shoot in-app:** if device location is enabled, use the **current location**
  at capture time.
- **Manual entry:** the location field is a **Google Maps place picker**
  (search/select), not free text.
- **Stretch:** use the Google Maps API to detect the **specific gas station**
  the user is currently at and pre-fill it.

Implementation notes (when we build it):
- Add a `location` (name + lat/lng) to `fuel_entries` (migration + RLS unchanged).
- Add it to the `FuelEntry` type/schema + capture confirm step (optional field).
- Needs `expo-location` (current position) + a Maps/Places API key (server-side,
  like Gemini) — and likely a **dev build** for background/precise location.
- Home: PieChart (chart-kit) of fill-ups grouped by location.
