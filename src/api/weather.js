import { CONFIG } from "../../config.js";
import { safeFetch } from "../utils/helpers.js";
import { state } from "../utils/state.js";

export async function fetchWeather(city) {
  const key = `weather:${city.toLowerCase()}`;
  const cached = state.get(key);
  if (cached) return cached;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city,
  )}&units=metric&appid=${CONFIG.WEATHER_API_KEY}`;

  const d = await safeFetch(url);
  if (!d || !d.main) throw new Error("Weather data unavailable");

  const out = {
    temp: Math.round(d.main.temp),
    feelsLike: Math.round(d.main.feels_like),
    humidity: d.main.humidity,
    wind: Math.round(d.wind.speed),
    description: d.weather?.[0]?.description || "unknown",
    icon: d.weather?.[0]?.icon || "01d",
  };

  state.set(key, out);
  return out;
}
