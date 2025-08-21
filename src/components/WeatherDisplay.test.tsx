import { render, screen } from '@testing-library/react';
import { describe, expect, it, test } from "vitest";
import WeatherDisplay from './WeatherDisplay';

test('should display the correct weather information', () => {
    render(<WeatherDisplay city='Göteborg' temperature={18} condition='Regni' />);

    expect(screen.getByText('Vädret i Göteborg')).toBeInTheDocument();
    expect(screen.getByText('Temperatur: 18°C')).toBeInTheDocument();
    expect(screen.getByText('Väder: Regnigt')).toBeInTheDocument();
});