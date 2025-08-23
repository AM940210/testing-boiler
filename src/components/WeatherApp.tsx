import React, {useEffect, useState } from "react";
import WeatherDisplay from "./WeatherDisplay";

const WeatherApp: React.FC = () => {
    const [weatherData, setWeatherData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const res = await fetch("https://api.example.com/weather"); // You can replace with a mock URL
                const data = await res.json();

                // Check if required fields exist
                if (!data.name || !data.main?.temp || !data.weather?.[0]?.description) {
                    throw new Error("Malformad data");
                }

                setWeatherData({
                    city: data.name,
                    temperature: data.main.temp,
                    condition: data.weather[0].description,
                });
            } catch (err: any) {
                setError("Fel: Kunde inte hämta väderdata.");
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, []);

    if (loading) return <p>Laddar väder...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>Weather App</h1>
            {weatherData && (
                <WeatherDisplay
                    city={weatherData.city}
                    temperature={weatherData.temperature}
                    condition={weatherData.condition}
                />  
            )}
            
        </div>
    );
};

export default WeatherApp;