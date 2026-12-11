import "./styles.css";
import { fetchWeather } from "./api.js";
import { processWeatherData } from "./weather.js";
import { renderWeather, setLoading, showError, clearError } from "./dom.js";

const form = document.querySelector("#search-form");
const unitButtons = document.querySelectorAll("[data-unit]");

let unit = "C";
let currentWeather = null;
let latestRequest = 0;

async function search(location) {
  // Only the newest search is shown if several are running at once
  const requestId = ++latestRequest;
  clearError();
  setLoading(true);

  try {
    const data = await fetchWeather(location);
    if (requestId !== latestRequest) {
      return;
    }
    currentWeather = processWeatherData(data);
    console.log(currentWeather);
    renderWeather(currentWeather, unit);
  } catch (error) {
    if (requestId === latestRequest) {
      showError(error.message);
    }
  } finally {
    if (requestId === latestRequest) {
      setLoading(false);
    }
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const location = form.elements.location.value.trim();
  if (location) {
    search(location);
  }
});

// Switching units only redraws the page, it doesn't fetch again
unitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    unit = button.dataset.unit;
    unitButtons.forEach((other) => other.classList.toggle("active", other === button));
    if (currentWeather) {
      renderWeather(currentWeather, unit);
    }
  });
});

search("London");
