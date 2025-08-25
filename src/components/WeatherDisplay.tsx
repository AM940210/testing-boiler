import React from 'react';
import './WeatherDisplay.css';

interface WeatherDisplayProps {
    city?: string;
    temperature?: number;
    condition?: string;
};

function getWeatherIcon(condition?: string) {
    if (!condition) return '🌡'; // Fallback missing condition
    if (condition.toLowerCase().includes('sol')) return '☀️';
    if (condition.toLowerCase().includes('regn')) return '🌧';
    if (condition.toLowerCase().includes('snö')) return '❄️';
    if (condition.toLowerCase().includes('moln')) return '☁️';
    return '🌡';
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ city, temperature, condition}) => {
    // Fallback if any key prop is missing
    if (!city || temperature === undefined) {
        return <p>Data saknas</p>;
    }

    return (
        <div className='weather-content'>
            <div style={{textAlign: 'center', fontSize: '5rem', marginBottom: '0.5rem'}}>
                {getWeatherIcon(condition)}
            </div>
            <div style={{textAlign: 'center'}}>
                <h2>Temperatur: {temperature}°C</h2>
                <h3>Vädret: i {city}</h3>
                <p>Väder: {condition}</p>
            </div>
            
        </div>
    );
};

export default WeatherDisplay;