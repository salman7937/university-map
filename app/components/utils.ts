const deg2rad = (deg: number) => deg * (Math.PI / 180);

export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const isInsideBounds = (
  point: [number, number],
  bounds: [[number, number], [number, number]]
): boolean => {
  if (!point || !bounds) return false;
  const [lat, lng] = point;
  const [[neLat, neLng], [swLat, swLng]] = bounds;
  return lat <= neLat && lat >= swLat && lng <= neLng && lng >= swLng;
};
