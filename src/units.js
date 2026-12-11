// Temperatures are stored in Fahrenheit and converted only for display

export function toCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

export function formatTemp(fahrenheit, unit) {
  const value = unit === "C" ? toCelsius(fahrenheit) : fahrenheit;
  return `${Math.round(value)}°${unit}`;
}

export function formatWind(mph, unit) {
  return unit === "C" ? `${Math.round(mph * 1.609)} km/h` : `${Math.round(mph)} mph`;
}
