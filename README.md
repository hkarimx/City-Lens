# 🌆 CityLens

CityLens is a simple web app that lets you explore **weather**, **news**, and **photos** for any city — all in one clean dashboard.

![CityLens Preview](public/citylens-preview.png)

---

## ✨ Features

- 🌦️ Shows current weather (temperature, feels like, humidity, wind, description)
- 📰 Displays the latest local news headlines
- 📸 Fetches beautiful photos from Unsplash
- 💾 Caches API results to improve speed and reduce load
- 🎨 Modern, responsive design with a dark theme

---

## 🧩 Tech Stack

- **HTML**, **CSS**, **Vanilla JavaScript**
- **APIs:**
  - [OpenWeatherMap](https://openweathermap.org/)
  - [GNews](https://gnews.io/) or [NewsAPI](https://newsapi.org/)
  - [Unsplash](https://unsplash.com/developers)

---

## 📁 Project Structure

```bash
CityLens/
├── public/                        # Static assets (CSS, icons, images)
├── src/                           # Source code (APIs, pages, utils, views)
│
├── .gitignore                     # Git ignore configuration
├── config.example.js              # Example config
├── index.html                     # Main HTML
├── package.json                   # Dependencies
├── package-lock.json              # Dependency lock file
└── README.md                      # Project documentation

```

## 🧩 Run Locally

1. Install dependencies
   ```bash
   npm install
   ```
2. Add your API keys to `config.example.js`
3. npm run dev
4. Visit in your browser
   👉 http://localhost:3000
