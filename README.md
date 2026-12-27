# 🌤️ Today's Weather App

A responsive and user-friendly weather application that provides real-time weather information for cities around the world using the OpenWeatherMap API.

## 🚀 Features

- Search weather by city name.
- Get weather information using your current location.
- Display temperature and weather conditions.
- View humidity, wind speed, pressure, and feels-like temperature.
- Display minimum and maximum temperatures.
- Dark mode with saved user preference.
- Recent searches with clear history option.
- Responsive design for desktop and mobile devices.
- Loading and error messages for better user experience.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- OpenWeatherMap API
- Browser Geolocation API
- Local Storage

## 📁 Project Structure

```text
weather-forecasting-app/
│
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   └── js/
│       ├── config.local.js
│       └── script.js
│
├── docs/
│   ├── project-synopsis.md
│   ├── srs.md
│   └── testing.md
│
├── index.html
├── README.md
└── .gitignore
```

## ⚙️ How to Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/Sonamika07/weather-forecasting-app.git
   ```

2. Open the project folder in VS Code.

3. Create a file named `config.local.js` inside `assets/js/`.

4. Add your OpenWeatherMap API key:

   ```javascript
   window.API_KEY = "YOUR_API_KEY";
   ```

5. Open `index.html` using the Live Server extension in VS Code.

6. Search for a city to view its current weather.

## 🔑 API Used

This project uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/api) to retrieve real-time weather information.

You need your own API key to run the application.

**Security Note:** The API key used in this frontend project is visible to browser users. Never use this setup for a public production deployment. A backend or serverless API proxy should be used to protect the key.

## 📱 Responsive Design

The application is designed to work across desktop, tablet, and mobile screen sizes.

## 👩‍💻 Author

**Sonamika07**

GitHub: [@Sonamika07](https://github.com/Sonamika07)

---

⭐ If you find this project useful, consider giving it a star!