import { fetchWeather } from "./weather.js";
import { fetchNews } from "./news.js";
import { fetchPhotos } from "./photo.js";

export async function fetchAllCityData(city) {
  const [w, n, p] = await Promise.allSettled([
    fetchWeather(city),
    fetchNews(city),
    fetchPhotos(city),
  ]);

  return {
    weather: w.status === "fulfilled" ? w.value : { error: w.reason.message },
    news: n.status === "fulfilled" ? n.value : { error: n.reason.message },
    photos: p.status === "fulfilled" ? p.value : { error: p.reason.message },
  };
}
