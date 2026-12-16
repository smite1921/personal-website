import { useSyncExternalStore } from "react"
import { DEFAULT_CITY, selectCity } from "./location"

function subscribeToLocation() {
  return () => {}
}

function getCityFromHtml() {
  const attributes = document.documentElement.dataset
  return selectCity(
    attributes.visitorCountry ?? "",
    attributes.visitorLatitude ?? "",
    attributes.visitorLongitude ?? "",
  )
}

function getServerCity() {
  return DEFAULT_CITY
}

export function useVisitorCity() {
  return useSyncExternalStore(
    subscribeToLocation,
    getCityFromHtml,
    getServerCity,
  )
}
