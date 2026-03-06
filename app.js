
// WeatherApp Constructor
function WeatherApp() {

    this.cityInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");
    this.weatherDisplay = document.getElementById("weatherDisplay");

}

// Initialize App
WeatherApp.prototype.init = function () {

    this.showWelcome();

    this.searchBtn.addEventListener(
        "click",
        this.handleSearch.bind(this)
    );

    this.cityInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            this.handleSearch();
        }
    });

};

// Welcome Message
WeatherApp.prototype.showWelcome = function () {

    this.weatherDisplay.innerHTML = `
        <h2>SkyFetch Weather Dashboard</h2>
        <p>Search for a city to see weather information</p>
    `;

};

// Handle Search
WeatherApp.prototype.handleSearch = function () {

    const city = this.cityInput.value.trim();

    if (city === "") {
        this.showError("Please enter a city name");
        return;
    }

    this.getWeather(city);
};

// Loading State
WeatherApp.prototype.showLoading = function () {

    this.weatherDisplay.innerHTML = `
        <div class="spinner"></div>
        <p>Loading weather data...</p>
    `;

};

// Error Message
WeatherApp.prototype.showError = function (message) {

    this.weatherDisplay.innerHTML = `
        <p class="error">${message}</p>
    `;

};

// Fetch Weather + Forecast
WeatherApp.prototype.getWeather = async function (city) {

    const apiKey ="ad29649ba537c7799b473c9fcd9c64cf" ;

    const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

    this.showLoading();

    try {

        const [weatherRes, forecastRes] = await Promise.all([
            axios.get(weatherURL),
            axios.get(forecastURL)
        ]);

        this.displayWeather(weatherRes.data);

        const forecastData =
            this.processForecastData(forecastRes.data.list);

        this.displayForecast(forecastData);

    }
    catch (error) {

        this.showError("City not found. Please try again.");

    }

};

// Display Current Weather
WeatherApp.prototype.displayWeather = function (data) {

    const city = data.name;
    const temp = data.main.temp;
    const description = data.weather[0].description;
    const icon =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    this.weatherDisplay.innerHTML = `
        <h2>${city}</h2>
        <img src="${icon}">
        <p>Temperature: ${temp}°C</p>
        <p>${description}</p>
        <div id="forecast"></div>
    `;

};

// Process Forecast Data (Get 5 days)
WeatherApp.prototype.processForecastData = function (list) {

    const dailyForecast = [];

    for (let i = 0; i < list.length; i++) {

        if (list[i].dt_txt.includes("12:00:00")) {
            dailyForecast.push(list[i]);
        }

        if (dailyForecast.length === 5) {
            break;
        }

    }

    return dailyForecast;

};

// Display Forecast Cards
WeatherApp.prototype.displayForecast = function (data) {

    const forecastContainer =
        document.getElementById("forecast");

    data.forEach(day => {

        const date = new Date(day.dt_txt);

        const dayName =
            date.toLocaleDateString("en-US", { weekday: "long" });

        const icon =
            `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <h4>${dayName}</h4>
                <img src="${icon}">
                <p>${day.main.temp}°C</p>
                <p>${day.weather[0].description}</p>
            </div>
        `;

    });

};

// Create App Instance
const app = new WeatherApp();
app.init();