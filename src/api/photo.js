import { CONFIG } from "../../config.js";
import { safeFetch } from "../utils/helpers.js";
import { state } from "../utils/state.js";

export async function fetchPhotos(city) {
  const key = `photos:${city.toLowerCase()}`;
  const cached = state.get(key);
  if (cached) return cached;

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    city + " landscape",
  )}&per_page=8&orientation=landscape&client_id=${CONFIG.UNSPLASH_ACCESS_KEY}`;

  const d = await safeFetch(url);
  const results = d.results || [];
  if (!results.length) throw new Error("No photos found");

  const out = results.map((p) => ({
    url: p.urls.regular,
    alt: p.alt_description || `View of ${city}`,
    photographer: p.user.name,
    photographerUrl: p.user.links.html,
  }));

  state.set(key, out);
  return out;
}
