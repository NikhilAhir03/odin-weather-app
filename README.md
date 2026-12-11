# Weather App

A weather forecast site built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-weather-app) JavaScript course.

## Features

- Search for any city or place
- Shows the current temperature, conditions, feels-like temperature, humidity, wind and chance of rain
- A 7 day forecast with highs and lows
- Toggle between °C and °F. This only redraws the page and doesn't call the API again
- The background color and weather icon change with the weather (sunny, cloudy, rainy, stormy, snowy or night)
- A loading spinner while the data is on its way, and a friendly message if a place can't be found

## How it works

- `src/api.js` - `fetchWeather()` uses `fetch` with `async`/`await` to get data from the Visual Crossing API
- `src/weather.js` - `processWeatherData()` keeps only the data the app needs
- `src/units.js` - converts and formats temperatures and wind speed
- `src/icons.js` - picks an emoji and background theme for each weather type
- `src/dom.js` - displays everything on the page
- `src/index.js` - handles the search form and the unit toggle

## Running it locally

```bash
npm install
npm run dev     # development server at http://localhost:8080
npm run build   # production build in dist/
```

A GitHub Actions workflow builds the app and publishes it to GitHub Pages on every push to `main`.

## Credits

Weather data by [Visual Crossing](https://www.visualcrossing.com/).
