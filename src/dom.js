import { formatTemp, formatWind } from "./units.js";
import { getIcon } from "./icons.js";

const weatherSection = document.querySelector("#weather");
const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#error");
const themes = ["sunny", "night", "cloudy", "rainy", "stormy", "snowy"];

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function dayName(dateText, index) {
  if (index === 0) {
    return "Today";
  }
  return new Date(`${dateText}T00:00:00`).toLocaleDateString("en-US", { weekday: "short" });
}

export function setLoading(isLoading) {
  loading.hidden = !isLoading;
}

export function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

export function clearError() {
  errorMessage.hidden = true;
}

export function setTheme(iconName) {
  const { theme } = getIcon(iconName);
  document.body.classList.remove(...themes.map((name) => `theme-${name}`));
  document.body.classList.add(`theme-${theme}`);
}

export function renderWeather(weather, unit) {
  const { current } = weather;
  weatherSection.textContent = "";

  // Current conditions
  const now = createElement("div", "current");
  now.append(
    createElement("h2", "location", weather.location),
    createElement("div", "big-icon", getIcon(current.icon).emoji),
    createElement("p", "temp", formatTemp(current.temp, unit)),
    createElement("p", "conditions", current.conditions)
  );

  const details = createElement("ul", "details");
  [
    ["Feels like", formatTemp(current.feelsLike, unit)],
    ["Humidity", `${Math.round(current.humidity)}%`],
    ["Wind", formatWind(current.windSpeed, unit)],
    ["Chance of rain", `${Math.round(current.chanceOfRain ?? 0)}%`],
  ].forEach(([label, value]) => {
    const item = createElement("li");
    item.append(createElement("span", "label", label), createElement("span", "value", value));
    details.appendChild(item);
  });
  now.appendChild(details);

  if (weather.summary) {
    now.appendChild(createElement("p", "summary", weather.summary));
  }

  // 7 day forecast
  const forecast = createElement("ul", "forecast");
  weather.days.forEach((day, index) => {
    const card = createElement("li", "day");
    card.title = day.conditions;
    card.append(
      createElement("span", "day-name", dayName(day.date, index)),
      createElement("span", "day-icon", getIcon(day.icon).emoji),
      createElement("span", "day-high", formatTemp(day.high, unit)),
      createElement("span", "day-low", formatTemp(day.low, unit))
    );
    forecast.appendChild(card);
  });

  weatherSection.append(now, forecast);
  weatherSection.hidden = false;
  setTheme(current.icon);
}
