import React from 'react';

type WeatherDisplayProps = {
    city: string;
    temperature: number;
    condition: string;
};

const WeatherDisplay: React.FC<WeahterDisplayProps> = ({ city, temperature, condition}) => {
    return (
        <div>
            <h2>Värdret i {City}</h2>
            <p>Temperature: {temperature}°C</p>
            <p>väder: {condition}</p>
        </div>
    );
};

export default WeatherDisplay;