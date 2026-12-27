


// ========================================
// TODAY'S WEATHER APP
// OpenWeatherMap API Configuration
// ========================================

// IMPORTANT: Keep your existing real API key here.
// Do not share your API key publicly.

const API_KEY = window.API_KEY;

const API_URL = "https://api.openweathermap.org/data/2.5/weather";


// ========================================
// GET HTML ELEMENTS
// ========================================

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

const loading = document.getElementById("loading");

const errorMessage = document.getElementById("error-message");
const errorText = document.getElementById("error-text");

const statusMessage = document.getElementById("status-message");
const statusText = document.getElementById("status-text");

const welcomeCard = document.getElementById("welcome-card");
const weatherDashboard = document.getElementById("weather-dashboard");

const themeToggle = document.getElementById("theme-toggle");
const locationButton = document.getElementById("location-button");

const footerYear = document.getElementById("footer-year");

// Recent Searches elements
const recentCard = document.getElementById("recent-card");
const recentCities = document.getElementById("recent-cities");
const clearHistoryButton = document.getElementById("clear-history");


// ========================================
// CHECK HTML ELEMENTS
// ========================================

if (
    !searchForm ||
    !cityInput ||
    !searchButton ||
    !locationButton ||
    !themeToggle
) {
    console.error("Some HTML elements are missing.");
} else {
    console.log("HTML elements connected successfully!");
}


// ========================================
// SET CURRENT YEAR
// ========================================

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


// ========================================
// SHOW LOADING
// ========================================

function showLoading() {
    loading.classList.remove("hidden");
    errorMessage.classList.add("hidden");
    statusMessage.classList.add("hidden");

    searchButton.disabled = true;
    searchButton.textContent = "Searching...";
}


// ========================================
// HIDE LOADING
// ========================================

function hideLoading() {
    loading.classList.add("hidden");

    searchButton.disabled = false;
    searchButton.textContent = "Search";
}


// ========================================
// SHOW ERROR MESSAGE
// ========================================

function showError(message) {
    errorText.textContent = message;

    errorMessage.classList.remove("hidden");
    statusMessage.classList.add("hidden");
}


// ========================================
// SHOW STATUS MESSAGE
// ========================================

function showStatus(message) {
    statusText.textContent = message;

    statusMessage.classList.remove("hidden");
    errorMessage.classList.add("hidden");
}


// ========================================
// SEARCH FORM EVENT
// ========================================

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    searchWeather(city);
});


// ========================================
// SEARCH WEATHER BY CITY
// ========================================

async function searchWeather(city) {
    showLoading();

    try {
        const url =
            `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to fetch weather data.");
        }

        displayWeather(data);

        welcomeCard.classList.add("hidden");
        weatherDashboard.classList.remove("hidden");

        statusMessage.classList.add("hidden");
        errorMessage.classList.add("hidden");

        console.log("Weather data received:", data);

    } catch (error) {
        console.error("Weather API Error:", error);

        weatherDashboard.classList.add("hidden");

        if (error.message === "city not found") {
            showError("City not found. Please enter a valid city name.");
        } else {
            showError(error.message);
        }

    } finally {
        hideLoading();
    }
}


// ========================================
// DISPLAY WEATHER DATA
// ========================================

function displayWeather(data) {
    document.getElementById("city-name").textContent =
        `${data.name}, ${data.sys.country}`;

    document.getElementById("current-date").textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("temperature").textContent =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById("weather-description").textContent =
        data.weather[0].description;

    document.getElementById("max-temperature").textContent =
        `${Math.round(data.main.temp_max)}°C`;

    document.getElementById("min-temperature").textContent =
        `${Math.round(data.main.temp_min)}°C`;

    document.getElementById("humidity").textContent =
        `${data.main.humidity}%`;

    document.getElementById("wind-speed").textContent =
        `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

    document.getElementById("pressure").textContent =
        `${data.main.pressure} hPa`;

    document.getElementById("feels-like").textContent =
        `${Math.round(data.main.feels_like)}°C`;

    const iconCode = data.weather[0].icon;

    document.getElementById("weather-icon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById("weather-icon").alt =
        data.weather[0].description;

    document.getElementById("weather-updated").textContent =
        "Last updated: " + new Date().toLocaleTimeString();

    // Save city in Recent Searches
    saveRecentCity(data.name);
}


// ========================================
// DARK MODE WITH SAVED PREFERENCE
// ========================================

// Restore saved theme when app opens
const savedTheme = localStorage.getItem("weatherTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

// Toggle and save theme
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");

    const darkModeEnabled =
        document.body.classList.contains("dark-theme");

    themeToggle.textContent = darkModeEnabled ? "☀️" : "🌙";

    localStorage.setItem(
        "weatherTheme",
        darkModeEnabled ? "dark" : "light"
    );
});


// ========================================
// CURRENT LOCATION BUTTON
// ========================================

locationButton.addEventListener("click", function() {
    if (!navigator.geolocation) {
        showError("Your browser does not support location services.");
        return;
    }

    locationButton.disabled = true;
    locationButton.textContent = "📍 Detecting location...";

    navigator.geolocation.getCurrentPosition(
        function(position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            console.log("Location detected:", latitude, longitude);

            searchWeatherByLocation(latitude, longitude);
        },

        function(error) {
            if (error.code === 1) {
                showError(
                    "Location permission denied. Please allow location access."
                );
            } else if (error.code === 2) {
                showError("Your location could not be detected.");
            } else {
                showError("Location request timed out. Please try again.");
            }

            locationButton.disabled = false;
            locationButton.textContent = "📍 Use My Current Location";
        },

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
});


// ========================================
// SEARCH WEATHER BY CURRENT LOCATION
// ========================================

async function searchWeatherByLocation(latitude, longitude) {
    showLoading();

    try {
        const url =
            `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to fetch location weather."
            );
        }

        displayWeather(data);

        welcomeCard.classList.add("hidden");
        weatherDashboard.classList.remove("hidden");

        errorMessage.classList.add("hidden");
        statusMessage.classList.add("hidden");

        console.log("Current location weather:", data);

    } catch (error) {
        console.error("Location Weather Error:", error);
        showError(error.message);

    } finally {
        hideLoading();

        locationButton.disabled = false;
        locationButton.textContent = "📍 Use My Current Location";
    }
}


// ========================================
// SAVE RECENT SEARCHES
// ========================================

function saveRecentCity(city) {
    let cities = JSON.parse(
        localStorage.getItem("recentCities") || "[]"
    );

    // Remove duplicate city names
    cities = cities.filter(
        item => item.toLowerCase() !== city.toLowerCase()
    );

    // Add latest city at the beginning
    cities.unshift(city);

    // Keep only last 5 cities
    cities = cities.slice(0, 5);

    localStorage.setItem("recentCities", JSON.stringify(cities));

    displayRecentCities();
}


// ========================================
// DISPLAY RECENT SEARCHES
// ========================================

function displayRecentCities() {
    // Recent Searches HTML section is optional
    if (!recentCard || !recentCities) {
        return;
    }

    const cities = JSON.parse(
        localStorage.getItem("recentCities") || "[]"
    );

    recentCities.innerHTML = "";

    if (cities.length === 0) {
        recentCard.classList.add("hidden");
        return;
    }

    recentCard.classList.remove("hidden");

    cities.forEach(function(city) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "recent-city";
        button.textContent = city;

        button.addEventListener("click", function() {
            cityInput.value = city;
            searchWeather(city);
        });

        recentCities.appendChild(button);
    });
}


// ========================================
// CLEAR RECENT SEARCHES
// ========================================

if (clearHistoryButton) {
    clearHistoryButton.addEventListener("click", function() {
        localStorage.removeItem("recentCities");
        displayRecentCities();
    });
}


// ========================================
// INITIAL APP SETUP
// ========================================

displayRecentCities();

console.log("Today's Weather App JavaScript loaded successfully!");
