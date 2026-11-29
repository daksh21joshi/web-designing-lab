// Get weather using the free Open-Meteo geocoding and forecast APIs.
const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const statusText = document.getElementById("status");
const resultBox = document.getElementById("weatherResult");

function weatherDescription(code) {
  const descriptions = {
    0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",
    45:"Fog",48:"Depositing rime fog",51:"Light drizzle",53:"Drizzle",
    55:"Dense drizzle",61:"Slight rain",63:"Moderate rain",65:"Heavy rain",
    71:"Slight snow",73:"Moderate snow",75:"Heavy snow",80:"Rain showers",
    81:"Moderate rain showers",82:"Violent rain showers",95:"Thunderstorm"
  };
  return descriptions[code] || "Weather conditions";
}

weatherForm.addEventListener("submit", async function(event) {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  statusText.textContent = "Finding city and weather...";
  resultBox.hidden = true;

  try {
    // First find the city's latitude and longitude.
    const geoResponse = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1&language=en&format=json"
    );
    if (!geoResponse.ok) throw new Error("Could not search for this city.");
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Check the spelling and try again.");
    }

    const location = geoData.results[0];

    // Use the coordinates to request current weather.
    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" +
      location.latitude + "&longitude=" + location.longitude +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m";
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Weather service is unavailable.");
    const weatherData = await weatherResponse.json();
    const current = weatherData.current;

    document.getElementById("place").textContent =
      location.name + (location.country ? ", " + location.country : "");
    document.getElementById("description").textContent =
      weatherDescription(current.weather_code);
    document.getElementById("temperature").textContent =
      Math.round(current.temperature_2m) + " °C";
    document.getElementById("details").textContent =
      "Feels like " + current.apparent_temperature + " °C · Humidity " +
      current.relative_humidity_2m + "% · Wind " + current.wind_speed_10m + " km/h";

    resultBox.hidden = false;
    statusText.textContent = "";
  } catch (error) {
    statusText.textContent = error.message + " Please try again.";
  }
});