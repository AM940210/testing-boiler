import React, {useEffect, useState } from "react";
import WeatherDisplay from "./WeatherDisplay";

// OpenWeatherMap API_KEY här (endast en rad, utan kommentar). API-nyckeln ska ligga på en rad och vara inom citattecken.
const API_KEY = "da5260e008cd65a1b07b3d94f9c75ab1";

const WeatherApp: React.FC = () => {
    const [weatherData, setWeatherData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const res = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=Stockholm&units=metric&lang=se&appid=${API_KEY}`
                );
                const data = await res.json();

                // Check if required fields exist
                if (!data.name || !data.main?.temp || !data.weather?.[0]?.description) {
                    throw new Error("Malformad data");
                }

                setWeatherData({
                    city: data.name,
                    temperature: Math.round(data.main.temp),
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
        <div className="weather-container">
            <button
                style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    fontSize: "32px",
                    background: "none",
                    border: "none",
                    cursor: "pointer"
                }}
                aria-label="Lägg till stad"
                onClick={() => alert("Lägg till stad-funktion kommer här!")}
            >+</button>
            <div className="weather-header">
               <h1>Weather App</h1> 
            </div>
            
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