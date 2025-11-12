const weatherForm = document.querySelector(".weather-form");
const cityName = document.getElementById("city-name");
const weatherCard = document.querySelector(".weather-card");
const apiKey = "dummy_api_key";

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityName.value;

  if (city) {
    const weatherData = await getWeatherData(city);
    displayWeatherData(weatherData);
  } else {
    displayError("Please enter a city");
  }
});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Couldn't fetch weather data");
    }
    return response.json();
  } catch (error) {
    console.log(error);
  }
}

function displayWeatherData(data) {
  const {
    name: city,
    main: { humidity, temp },
    weather: [{ description, id }],
  } = data;

  const cityDisplay = document.createElement("p");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const emojiDisplay = document.createElement("p");

  cityDisplay.textContent = city;
  tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descDisplay.textContent = description;
  emojiDisplay.textContent = getEmoji(id);

  cityDisplay.classList.add("city-display");
  tempDisplay.classList.add("temp-display");
  humidityDisplay.classList.add("humidity-display");
  descDisplay.classList.add("desc-display");
  emojiDisplay.classList.add("weather-emoji");

  weatherCard.textContent = "";
  weatherCard.style.display = "block";
  weatherCard.appendChild(cityDisplay);
  weatherCard.appendChild(tempDisplay);
  weatherCard.appendChild(humidityDisplay);
  weatherCard.appendChild(descDisplay);
  weatherCard.appendChild(emojiDisplay);
}

function getEmoji(weatherId) {
  if (200 <= weatherId && weatherId < 300) {
    return "⛈️";
  } else if (300 <= weatherId && weatherId < 500) {
    return "🌧️";
  } else if (500 <= weatherId && weatherId < 600) {
    return "🌧️";
  } else if (600 <= weatherId && weatherId < 700) {
    return "🌨️";
  } else if (700 <= weatherId && weatherId < 800) {
    return "🌫️";
  } else if (weatherId === 800) {
    return "☀️";
  } else if (801 <= weatherId && weatherId < 810) {
    return "☁️";
  } else {
    return "❓";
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
