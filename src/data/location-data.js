const data = [
  { location: "New York", latitude: 40.7128, longitude: -74.006 },
  { location: "Los Angeles", latitude: 34.0522, longitude: -118.2437 },
  { location: "London", latitude: 51.5074, longitude: -0.1278 },
  { location: "Paris", latitude: 48.8566, longitude: 2.3522 },
  { location: "Berlin", latitude: 52.52, longitude: 13.405 },
  { location: "Rome", latitude: 41.9028, longitude: 12.4964 },
  { location: "Madrid", latitude: 40.4168, longitude: -3.7038 },
  { location: "Toronto", latitude: 43.6532, longitude: -79.3832 },
  { location: "Vancouver", latitude: 49.2827, longitude: -123.1207 },
  { location: "Tokyo", latitude: 35.6895, longitude: 139.6917 },
  { location: "Osaka", latitude: 34.6937, longitude: 135.5023 },
  { location: "Seoul", latitude: 37.5665, longitude: 126.978 },
  { location: "Beijing", latitude: 39.9042, longitude: 116.4074 },
  { location: "Shanghai", latitude: 31.2304, longitude: 121.4737 },
  { location: "Bangkok", latitude: 13.7563, longitude: 100.5018 },
  { location: "Dubai", latitude: 25.2048, longitude: 55.2708 },
  { location: "Istanbul", latitude: 41.0082, longitude: 28.9784 },
  { location: "Moscow", latitude: 55.7558, longitude: 37.6173 },
  { location: "Sydney", latitude: -33.8688, longitude: 151.2093 },
  { location: "Singapore", latitude: 1.3521, longitude: 103.8198 },
  { location: "New Delhi", latitude: 28.6139, longitude: 77.2088 },
  { location: "Dhaka", latitude: 23.8041, longitude: 90.4152 },
  { location: "Batagay", latitude: 67.6625, longitude: 134.6544 },
  { location: "Yakutsk", latitude: 62.0397, longitude: 129.7422 },
];

function getLocation() {
  return data;
}

function getLocationByName(location) {
  if (!location) return null;

  const filtered = data.filter(
    (item) => item.location.toLowerCase() === location.toLowerCase()
  );

  if (filtered.length > 0) {
    return filtered[0];
  } else {
    const defaultLocation = {
      location: "",
      latitude: 0,
      longitude: 0,
    };
    return defaultLocation;
  }
}

export { getLocation, getLocationByName };
