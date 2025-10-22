import { CONFIG } from "../../config.js";
import { safeFetch } from "../utils/helpers.js";
import { state } from "../utils/state.js";

export async function fetchNews(city) {
  const key = `news:${city.toLowerCase()}`;
  const cached = state.get(key);
  if (cached) return cached;

  const order =
    CONFIG.NEWS_PROVIDER === "gnews"
      ? ["gnews", "newsapi"]
      : CONFIG.NEWS_PROVIDER === "newsapi"
        ? ["newsapi", "gnews"]
        : ["gnews", "newsapi"];

  let lastErr;

  for (const prov of order) {
    try {
      const url =
        prov === "gnews"
          ? `https://gnews.io/api/v4/search?q=${encodeURIComponent(
              city,
            )}&lang=en&max=6&apikey=${CONFIG.GNEWS_API_KEY}`
          : `https://newsapi.org/v2/everything?q=${encodeURIComponent(
              city,
            )}&pageSize=6&language=en&sortBy=publishedAt&apiKey=${CONFIG.NEWSAPI_KEY}`;

      const data = await safeFetch(url);

      const articles = Array.isArray(data.articles) ? data.articles : [];
      if (!articles.length) throw new Error("No news found");

      const out = articles.slice(0, 6).map((a) => ({
        title: a.title,
        source: a.source?.name || a.source || "",
        url: a.url,
        publishedAt: a.publishedAt,
      }));

      state.set(key, out);
      return out;
    } catch (err) {
      lastErr = err;

      const msg = String(err?.message || "");
      const isAuthOrLimit =
        msg.includes("401") ||
        msg.includes("403") ||
        msg.toLowerCase().includes("limit") ||
        msg.toLowerCase().includes("forbidden");
      if (isAuthOrLimit) continue;

      break;
    }
  }

  throw new Error(lastErr?.message || "News unavailable");
}
