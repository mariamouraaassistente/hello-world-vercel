import type { Hub, Place } from "../types";

const EARTH_RADIUS_KM = 6371;

/** Distância em km entre dois pontos (haversine). */
export function distanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

export function googleMapsDirectionsUrl(hub: Hub, place: Place): string {
  const origin = `${hub.lat},${hub.lng}`;
  const destination = `${place.lat},${place.lng}`;
  const params = new URLSearchParams({
    api: "1",
    origin,
    destination,
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function osrmDirectionsUrl(hub: Hub, place: Place): string {
  // OSRM demo via project-osrm.org / OSM directions UI.
  return `https://map.project-osrm.org/?z=12&center=${place.lat}%2C${place.lng}&loc=${hub.lat}%2C${hub.lng}&loc=${place.lat}%2C${place.lng}&hl=pt&alt=0&srv=1`;
}

export function osmPlaceUrl(place: Place): string {
  return `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=15/${place.lat}/${place.lng}`;
}
