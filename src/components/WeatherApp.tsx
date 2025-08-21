import React from "react";
import WeatherDisplay from "./WeatherDisplay";

const WeatherApp: React.FC = () => {
    const weatherData = {
        city: 'Stockholm',
        temperature: 22,
        condition: 'Soligt',
    };

    return (
        <div>
            <h1>Weather App</h1>
            <WeatherDisplay
                city={weatherData.city}
                temperature={weatherData.temperature}
                condition={weatherData.condition}
            />
        </div>
    );
};

export default WeatherApp;