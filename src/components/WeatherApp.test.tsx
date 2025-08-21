import { render, screen } from '@testing-library/react';
import { describe, expect, it } from "vitest";
import WeatherApp from './WeatherApp';

describe('WeatherApp', () => {
    it("should display weather information for Stockholm", () => {
        render(<WeatherApp />);

        expect(
            screen.getByText((_, element) =>
                element !== null &&
                element.textContent?.replace(/\s+/g, ' ').trim() === 'Vädret i Stockholm'
            )
        ).toBeInTheDocument();

        expect(
            screen.getByText((_, element) =>
                element !== null &&
                element.textContent?.replace(/\s+/g, ' ').trim() === 'Temperatur: 22°C'
            )
        ).toBeInTheDocument();

        expect(
            screen.getByText((_, element) =>
                element !== null &&
                element.textContent?.replace(/\s+/g, ' ').trim() === 'Väder: Soligt'
            )
        ).toBeInTheDocument();
    }); 
});
