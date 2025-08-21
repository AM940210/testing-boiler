import { render, screen } from '@testing-library/react';
import { describe, expect, it } from "vitest";
import WeatherApp from './WeatherApp';

describe('WeatherApp', () => {
    it("should display weather information for Stockholm", () => {
        render(<WeatherApp />);

        expect(screen.getByText('Vädret i Stockholm')).toBeInTheDocument();
        expect(screen.getByText('Temperatur: 22°C')).toBeInTheDocument();
        expect(screen.getByText('Väder: Soligt')).toBeInTheDocument();
    }); 
});
