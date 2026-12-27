export default async function handler(req, res) {
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            message: "Weather API configuration is missing."
        });
    }

    const { city, lat, lon } = req.query;

    if (!city && (lat === undefined || lon === undefined)) {
        return res.status(400).json({
            message: "Please provide a city or latitude and longitude."
        });
    }

    const weatherUrl = new URL(
        "https://api.openweathermap.org/data/2.5/weather"
    );

    weatherUrl.searchParams.set("appid", apiKey);
    weatherUrl.searchParams.set("units", "metric");

    if (city) {
        weatherUrl.searchParams.set("q", city);
    } else {
        weatherUrl.searchParams.set("lat", lat);
        weatherUrl.searchParams.set("lon", lon);
    }

    try {
        const response = await fetch(weatherUrl);
        const data = await response.json();

        return res.status(response.status).json(data);
    } catch (error) {
        console.error("Weather API Error:", error);

        return res.status(500).json({
            message: "Weather service is temporarily unavailable."
        });
    }
}
