export function getSections() {
  return {
    weather: document.querySelector("#weather .card-content"),
    news: document.querySelector("#news .card-content"),
    photo: document.querySelector("#photo .card-content"),
  };
}

export function setLoading(el, on) {
  el.setAttribute("aria-busy", on ? "true" : "false");
  if (on) el.innerHTML = `<p class="loading">Loading</p>`;
}
