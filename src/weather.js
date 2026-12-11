// Turns the big API response into an object with only what the app needs
export function processWeatherData(data) {
  const current = data.currentConditions;

  return {
    location: data.resolvedAddress,
    summary: data.description || "",
    current: {
      temp: current.temp,
      feelsLike: current.feelslike,
      humidity: current.humidity,
      windSpeed: current.windspeed,
      conditions: current.conditions,
      icon: current.icon,
      chanceOfRain: current.precipprob ?? data.days[0].precipprob,
    },
    days: data.days.slice(0, 7).map((day) => ({
      date: day.datetime,
      high: day.tempmax,
      low: day.tempmin,
      conditions: day.conditions,
      icon: day.icon,
    })),
  };
}
