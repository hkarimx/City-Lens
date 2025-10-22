import { formatDate } from "../utils/helpers.js";

export function renderNews(target, data) {
  if (data.error) {
    target.innerHTML = `<p class="error">${data.error}</p>`;
    return;
  }

  if (!data.length) {
    target.innerHTML = `<p class="error">No news articles found</p>`;
    return;
  }

  target.innerHTML = `
    <ul class="news-list">
      ${data
        .map(
          (a) => `
          <li class="news-item">
            <a class="news-title" href="${a.url}" target="_blank" rel="noopener">
              ${a.title}
            </a>
            <div class="news-meta">
              <span class="news-source">${a.source}</span>
              <span class="news-date">${formatDate(a.publishedAt)}</span>
            </div>
          </li>`,
        )
        .join("")}
    </ul>
  `;
}
