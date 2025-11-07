const weatherForm = document.querySelector(".weather-form");
const cityName = document.getElementById("city-name");
const weatherCard = document.querySelector(".weather-card");
const apiKey = "dummy_api_key";

weatherForm.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityName.value;

    if (city) {
        const weatherData = await getWeatherData(city);
        displayWeatherData(weatherData);
    } else {
        displayError("Please enter a city.");
    }
});

async function getWeatherData(city) {

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Couldn't fetch weather data.");
        }
        return response.json();
    } catch(error) {
        console.error(error);
    }
}

function displayError(message) {
    const errorMessage = document.createElement("p");
    errorMessage.textContent = message;
    errorMessage.classList.add("error-display");

    weatherCard.textContent = "";
    weatherCard.style.display = "block";
    weatherCard.appendChild(errorMessage);
}