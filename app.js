// ======= SkyFetch Weather Dashboard - FINAL JS =======

class WeatherApp {
  constructor() {
    // HTML elements
    this.cityInput = document.getElementById("city-input");
    this.searchBtn = document.getElementById("search-btn");
    this.weatherContainer = document.getElementById("weather-container");
    this.forecastContainer = document.getElementById("forecast-container");
    this.recentButtonsContainer = document.getElementById("recent-buttons");
    this.clearHistoryBtn = document.getElementById("clear-history");

    // Data
    this.recentSearches = [];
    this.apiKey = "ad29649ba537c7799b473c9fcd9c64cf"; // Replace with your key

    // Event listeners
    this.searchBtn.addEventListener("click", () => {
      const city = this.cityInput.value.trim();
      if (city) this.getWeather(city);
    });

    this.cityInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const city = this.cityInput.value.trim();
        if (city) this.getWeather(city);
      }
    });

    this.clearHistoryBtn.addEventListener("click", () => this.clearHistory());

    // Init
    this.init();
  }

  // ====== Initialization ======
  init() {
    this.loadRecentSearches();
    this.loadLastCity();
  }

  // ====== Fetch Weather ======
  async getWeather(city) {
    try {
      // Current weather API
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${this.apiKey}`
      );
      if (!currentRes.ok) throw new Error("City not found");
      const currentData = await currentRes.json();

      // 5-day forecast API
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${this.apiKey}`
      );
      if (!forecastRes.ok) throw new Error("Forecast not found");
      const forecastData = await forecastRes.json();

      // Display
      this.displayCurrentWeather(currentData);
      this.displayForecast(forecastData);

      // Save search
      this.saveRecentSearch(city);
      localStorage.setItem("lastCity", city);
    } catch (error) {
      alert(error.message);
      console.error(error);
    }
  }

  // ====== Display Current Weather ======
  displayCurrentWeather(data) {
    this.weatherContainer.innerHTML = `
      <h2>${data.name}</h2>
      <p>${data.weather[0].description}</p>
      <p>🌡️ ${data.main.temp} °C</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon">
    `;
  }

  // ====== Display 5-Day Forecast ======
  displayForecast(data) {
    // Filter to 12:00pm each day
    const daily = data.list.filter((item) => item.dt_txt.includes("12:00:00"));
    this.forecastContainer.innerHTML = daily
      .map(
        (d) => `
      <div class="forecast-card">
        <h4>${new Date(d.dt_txt).toLocaleDateString()}</h4>
        <img src="https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png" alt="icon">
        <p>${d.weather[0].description}</p>
        <p>🌡️ ${d.main.temp} °C</p>
      </div>
    `
      )
      .join("");
  }

  // ====== Recent Searches ======
  loadRecentSearches() {
    const stored = localStorage.getItem("recentSearches");
    if (stored) {
      this.recentSearches = JSON.parse(stored);
      this.displayRecentSearches();
    }
  }

  saveRecentSearch(city) {
    // Title case
    city = city
      .toLowerCase()
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

    // Remove duplicate
    this.recentSearches = this.recentSearches.filter((c) => c !== city);

    // Add to front
    this.recentSearches.unshift(city);

    // Limit to 5
    if (this.recentSearches.length > 5) this.recentSearches.pop();

    // Save & display
    localStorage.setItem("recentSearches", JSON.stringify(this.recentSearches));
    this.displayRecentSearches();
  }

  displayRecentSearches() {
    this.recentButtonsContainer.innerHTML = "";
    this.recentSearches.forEach((city) => {
      const btn = document.createElement("button");
      btn.textContent = city;
      btn.addEventListener("click", () => this.getWeather(city));
      this.recentButtonsContainer.appendChild(btn);
    });
  }

  // ====== Auto-load last searched city ======
  loadLastCity() {
    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) this.getWeather(lastCity);
  }

  // ====== Clear history ======
  clearHistory() {
    localStorage.removeItem("recentSearches");
    localStorage.removeItem("lastCity");
    this.recentSearches = [];
    this.displayRecentSearches();
  }
}

// ====== Initialize App ======
document.addEventListener("DOMContentLoaded", () => new WeatherApp());