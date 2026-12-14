const MEDFORD_LAT = 42.4184;
const MEDFORD_LON = -71.1062;
const EARTH_RADIUS_MILES = 3958.8;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Computes great-circle distance in miles between two lat/lon pairs via Haversine.
 */
export function haversineMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_MILES * c;
}

function readHeader(
  headers: Record<string, string | string[] | undefined>,
  name: string
): string | undefined {
  const direct = headers[name] ?? headers[name.toLowerCase()];
  if (Array.isArray(direct)) return direct[0];
  return direct;
}

export interface DistanceResult {
  status: number;
  body: {
    distanceMiles: number | null;
  };
}

export function handleDistanceRequest(
  headers: Record<string, string | string[] | undefined>
): DistanceResult {
  const rawLat = readHeader(headers, "x-vercel-ip-latitude");
  const rawLon = readHeader(headers, "x-vercel-ip-longitude");

  if (!rawLat || !rawLon) {
    return { status: 200, body: { distanceMiles: null } };
  }

  const lat = Number.parseFloat(rawLat);
  const lon = Number.parseFloat(rawLon);

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < -90 ||
    lat > 90 ||
    lon < -180 ||
    lon > 180
  ) {
    return { status: 200, body: { distanceMiles: null } };
  }

  const miles = Math.round(haversineMiles(MEDFORD_LAT, MEDFORD_LON, lat, lon));
  return { status: 200, body: { distanceMiles: miles } };
}
