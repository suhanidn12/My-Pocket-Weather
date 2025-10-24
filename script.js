const apiKey = "4c69d8efeb234e88877131827252110"; 
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const body = document.body;

// Load Solapur by default
window.addEventListener("load", () => {
  getWeather("Solapur");
});

// Allow Enter key to trigger search
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// Search button event
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }
  getWeather(city);
  cityInput.value = "";
});

function getWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;

  weatherResult.innerHTML = "<p>Loading weather...</p>";

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      const icon = data.current.condition.icon;
      const description = data.current.condition.text;
      const temp = data.current.temp_c;
      const cityName = data.location.name;
      const country = data.location.country;
      const localTime = data.location.localtime;

      weatherResult.innerHTML = `
        <div class="fade-in">
          <h2>${cityName}, ${country}</h2>
          <p id="localTime"><i class="fas fa-clock"></i> ${localTime}</p>
          <img src="https:${icon}" alt="${description}">
          <h3>${temp}°C</h3>
          <p>${description}</p>
        </div>
      `;

      updateBackground(description.toLowerCase());
    })
    .catch(error => {
      console.error("Error fetching weather:", error);
      weatherResult.innerHTML = "<p>City not found. Try again.</p>";
      body.className = "default";
    });
}

function updateBackground(desc) {
  if (desc.includes("rain")) {
    body.className = "rainy";
  } else if (desc.includes("cloud")) {
    body.className = "cloudy";
  } else if (desc.includes("sun") || desc.includes("clear")) {
    body.className = "sunny";
  } else if (desc.includes("snow")) {
    body.className = "snow";
  } else if (desc.includes("storm") || desc.includes("thunder")) {
    body.className = "storm";
  } else {
    body.className = "default";
  }
}
