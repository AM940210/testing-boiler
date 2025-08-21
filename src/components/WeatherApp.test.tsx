import { render, screen } from '@testing-library/react';
import { describe, expect, it, test } from "vitest";
import WeatherApp from './WeatherApp';

test('WeatherApp passes the correct props to WeatherDisplay', () => {
    render(<WeatherApp />);

    expect(screen.getByText('Vädret i Stockholm')).toBeInTheDocument();
    expect(screen.getByText('Temperatur: 22°C')).toBeInTheDocument();
    expect(screen.getByText('Väder: Soligt')).toBeInTheDocument();
});
