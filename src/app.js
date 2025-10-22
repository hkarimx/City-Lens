import { fetchAllCityData } from "./api/index.js";
import { getSections, setLoading } from "./pages/home.js";
import { renderWeather } from "./views/weatherCard.js";
import { renderNews } from "./views/newsList.js";
import { renderPhoto } from "./views/photoCard.js";

const DEFAULT_CITY = "Amsterdam";

async function explore(city) {
  const S = getSections();

  setLoading(S.weather, true);
  setLoading(S.news, true);
  setLoading(S.photo, true);

  try {
    const data = await fetchAllCityData(city);

    setLoading(S.weather, false);
    renderWeather(S.weather, data.weather);

    setLoading(S.news, false);
    renderNews(S.news, data.news);

    setLoading(S.photo, false);
    renderPhoto(S.photo, data.photos);
  } catch (e) {
    [S.weather, S.news, S.photo].forEach((el) => {
      el.innerHTML = `<p class="error">${e.message}</p>`;
    });
  }
}

function init() {
  const form = document.getElementById("cityForm");
  const input = document.getElementById("city");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const c = input.value.trim();
    if (c) explore(c);
  });

  input.value = DEFAULT_CITY;
  explore(DEFAULT_CITY);
}

document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", init)
  : init();
