const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

// Gets the raw weather data for a location (in Fahrenheit / US units)
export async function fetchWeather(location) {
  const url = `${BASE_URL}/${encodeURIComponent(location)}?unitGroup=us&include=current,days&contentType=json`;
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error(`Couldn't find "${location}". Try another place.`);
    }
    throw new Error(`The weather service returned an error (${response.status}). Please try again.`);
  }

  return response.json();
}
