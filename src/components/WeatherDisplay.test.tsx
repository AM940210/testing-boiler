import { render, screen } from '@testing-library/react';
import { describe, expect, it } from "vitest";
import WeatherDisplay from './WeatherDisplay';

describe('WeatherDisplay', () => {
    it("should passes the correct props to WeatherDisplay", () => {
        render(<WeatherDisplay city='Göteborg' temperature={18} condition='Regnigt' />);

        expect(screen.getByText('Vädret i Göteborg')).toBeInTheDocument();
        expect(screen.getByText('Temperatur: 18°C')).toBeInTheDocument();
        expect(screen.getByText('Väder: Regnigt')).toBeInTheDocument();
    });

    it("should display negative temperatures correctly", () => {
        render(<WeatherDisplay city="Kiruna" temperature={-12} condition="Snöigt" />);

        expect(screen.getByText('Temperatur: -12°C')).toBeInTheDocument();
    });

    it("matches the snapshot", () => {
        const { container } = render(
            < WeatherDisplay city='Malmö' temperature={20} condition='Mölnigt' />
        );
        expect(container).toMatchSnapshot();
    });
});