import { render, screen } from '@testing-library/react';
import { describe, expect, it } from "vitest";
import WeatherDisplay from './WeatherDisplay';

describe('WeatherDisplay', () => {
    it("should pass the correct props to WeatherDisplay", () => {
        render(<WeatherDisplay city='Göteborg' temperature={18} condition='Regnigt' />);

        expect(screen.getByText('Vädret: i Göteborg')).toBeInTheDocument();
        expect(screen.getByText('Temperatur: 18°C')).toBeInTheDocument();
        expect(screen.getByText('Väder: Regnigt')).toBeInTheDocument();
    });

    it("should display negative temperatures correctly", () => {
        render(<WeatherDisplay city="Kiruna" temperature={-12} condition="Snöigt" />);
        expect(screen.getByText('Temperatur: -12°C')).toBeInTheDocument();
    });

    it("should render fallback text when data is missing", () => {
        render(<WeatherDisplay city='' temperature={undefined} condition='' />)
        expect(screen.getByText('Data saknas')).toBeInTheDocument();
    });

    it("should display default icon for unknown condition", () => {
        render(<WeatherDisplay city="Test" temperature={5} condition='halkigt' />);
        expect(screen.getByText('🌡')).toBeInTheDocument();
    });

    it("should display default icon when condition is missing", () => {
        render(<WeatherDisplay city='Test' temperature={5} />);
        expect(screen.getByText('🌡')).toBeInTheDocument();
    });
});