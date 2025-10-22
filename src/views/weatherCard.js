export function renderWeather(target, w) {
  if (w?.error) {
    target.innerHTML = `<p class="error">${w.error}</p>`;
    return;
  }

  target.innerHTML = `
    <div class="card-content">
      <div class="weather-top">
        <div class="temp-row">
          <div class="temp-main">${w.temp}°C</div>
          <img class="weather-icon"
               src="https://openweathermap.org/img/wn/${w.icon}@2x.png"
               alt="${w.description}">
        </div>

        <div class="condition-text">${w.description}</div>
      </div>

      <div class="weather-details">
        <div class="detail-item"><span class="label">Feels Like</span> <span class="value">${w.feelsLike}°C</span></div>
        <div class="detail-item"><span class="label">Humidity</span> <span class="value">${w.humidity}%</span></div>
        <div class="detail-item"><span class="label">Wind</span> <span class="value">${w.wind} km/h</span></div>
      </div>
    </div>
  `;
}
