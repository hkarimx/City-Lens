export function renderPhoto(target, photos) {
  if (!photos || photos.error) {
    target.innerHTML = `<p class="error">${photos?.error || "No photo found"}</p>`;
    return;
  }

  const list = Array.isArray(photos) ? photos.slice(0, 8) : [photos];

  target.innerHTML = `
    <div class="pc">
      <button class="pc-btn prev" aria-label="Previous">‹</button>
      <div class="pc-view" tabindex="0">
        <div class="pc-track">
          ${list
            .map(
              (p) => `
            <figure class="pc-slide">
              <img src="${p.url}" alt="${p.alt || "City photo"}" loading="lazy">
              <figcaption class="photo-credit">
                Photo by <a href="${p.photographerUrl}?utm_source=city_lens&utm_medium=referral" target="_blank" rel="noopener">
                  ${p.photographer}
                </a> on Unsplash
              </figcaption>
            </figure>
          `,
            )
            .join("")}
        </div>
      </div>
      <button class="pc-btn next" aria-label="Next">›</button>
    </div>
  `;

  const track = target.querySelector(".pc-track");
  const slides = target.querySelectorAll(".pc-slide");
  const prev = target.querySelector(".prev");
  const next = target.querySelector(".next");

  let i = 0;
  const go = (n) => {
    i = Math.max(0, Math.min(n, slides.length - 1));
    track.style.transform = `translateX(-${i * 100}%)`;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };

  prev.onclick = () => go(i - 1);
  next.onclick = () => go(i + 1);
  target.querySelector(".pc-view").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  });

  go(0);
}
