const apiKey = "ad29649ba537c7799b473c9fcd9c64cf";

const weatherDisplay = document.getElementById("weatherDisplay");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");


// Show loading spinner
function showLoading(){
    weatherDisplay.innerHTML = `
        <div class="spinner"></div>
        <p>Loading weather...</p>
    `;
}


// Show error message
function showError(message){
    weatherDisplay.innerHTML = `
        <div class="error">
            <p>${message}</p>
        </div>
    `;
}


// Display weather data
function displayWeather(data){

    const city = data.name;
    const temp = data.main.temp;
    const description = data.weather[0].description;
    const humidity = data.main.humidity;

    weatherDisplay.innerHTML = `
        <h2>${city}</h2>
        <p>Temperature: ${temp}°C</p>
        <p>Weather: ${description}</p>
        <p>Humidity: ${humidity}%</p>
    `;
}


// Fetch weather using async/await
async function getWeather(city){

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    showLoading();
    searchBtn.disabled = true;

    try{

        const response = await axios.get(url);
        const data = response.data;

        displayWeather(data);

    }
    catch(error){

        showError("City not found. Please try again.");

    }
    finally{

        searchBtn.disabled = false;

    }
}


// Search button click
searchBtn.addEventListener("click", function(){

    const city = cityInput.value.trim();

    if(city === ""){
        showError("Please enter a city name");
        return;
    }

    getWeather(city);

    cityInput.value = "";
    cityInput.focus();
});


// Enter key support
cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        searchBtn.click();
    }

});