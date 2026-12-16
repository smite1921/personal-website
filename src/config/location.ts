export type CityKey = "san-francisco" | "toronto" | "new-york"

// Use New York when GeoIP has no usable country or coordinates.
export const DEFAULT_CITY: CityKey = "new-york"

const cityLocations: Record<CityKey, string> = {
  "san-francisco": "san francisco, california",
  toronto: "toronto, canada",
  "new-york": "new york, new york",
}

export function selectCity(
  country: string,
  latitude: string,
  longitude: string,
): CityKey {
  // Treat Canadian visitors as Toronto. Other non-US countries use the fallback.
  if (country === "CA") return "toronto"
  if (country !== "US") return DEFAULT_CITY

  // US visitors need both coordinates to choose between the two cities.
  if (!latitude || !longitude) return DEFAULT_CITY

  const lat = Number(latitude)
  const lon = Number(longitude)
  // Reject missing, non-numeric, or out-of-range coordinates.
  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    Math.abs(lat) > 90 ||
    Math.abs(lon) > 180
  ) {
    return DEFAULT_CITY
  }

  // Compare great-circle proximity to New York and San Francisco.
  const radians = (degrees: number) => (degrees * Math.PI) / 180
  const proximity = (cityLatitude: number, cityLongitude: number) =>
    Math.sin(radians(lat)) * Math.sin(radians(cityLatitude)) +
    Math.cos(radians(lat)) *
      Math.cos(radians(cityLatitude)) *
      Math.cos(radians(lon - cityLongitude))

  return proximity(40.7128, -74.006) > proximity(37.7749, -122.4194)
    ? "new-york"
    : "san-francisco"
}

export function getCityLocation(city: CityKey): string {
  return cityLocations[city]
}
