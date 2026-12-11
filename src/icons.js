// Maps Visual Crossing icon names to an emoji and a background theme
const ICONS = {
  "clear-day": { emoji: "☀️", theme: "sunny" },
  "clear-night": { emoji: "🌙", theme: "night" },
  "partly-cloudy-day": { emoji: "⛅", theme: "cloudy" },
  "partly-cloudy-night": { emoji: "☁️", theme: "night" },
  cloudy: { emoji: "☁️", theme: "cloudy" },
  fog: { emoji: "🌫️", theme: "cloudy" },
  wind: { emoji: "💨", theme: "cloudy" },
  rain: { emoji: "🌧️", theme: "rainy" },
  "showers-day": { emoji: "🌦️", theme: "rainy" },
  "showers-night": { emoji: "🌧️", theme: "rainy" },
  "thunder-rain": { emoji: "⛈️", theme: "stormy" },
  "thunder-showers-day": { emoji: "⛈️", theme: "stormy" },
  "thunder-showers-night": { emoji: "⛈️", theme: "stormy" },
  snow: { emoji: "❄️", theme: "snowy" },
  "snow-showers-day": { emoji: "🌨️", theme: "snowy" },
  "snow-showers-night": { emoji: "🌨️", theme: "snowy" },
};

export function getIcon(name) {
  return ICONS[name] || { emoji: "🌡️", theme: "cloudy" };
}
