import L from "leaflet";

// The hub on the map is the route's "you are here" waypoint, not Leaflet's
// default blue pin. Styles live in global.css (.hub-map-pin).
export const hubPin = L.divIcon({
  className: "hub-map-pin",
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});
