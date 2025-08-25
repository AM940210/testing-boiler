import { render, screen, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from "vitest";
import WeatherApp from './WeatherApp';


describe('WeatherApp', () => {
    afterEach(() => {
        vi.clearAllMocks();
        cleanup();
    });

    it("should display weather information for Stockholm", async () => {
        window.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve({
                    name: "Stockholm",
                    main: { temp: 22 },
                    weather: [{ description: "Soligt" }]
                })
            })
        ) as any;

        render(<WeatherApp />);
    
        expect(await screen.findByText('Vädret: i Stockholm')).toBeInTheDocument();
        expect(await screen.findByText('Temperatur: 22°C')).toBeInTheDocument();
        expect(await screen.findByText('Väder: Soligt')).toBeInTheDocument();
    });
    
    it("should show a loading message while fetching weather data", () => {
        // Simulate pending fetch
        window.fetch = vi.fn(() => new Promise(() => {})) as any;

        render(<WeatherApp />);
        expect(screen.getByText("Laddar väder...")).toBeInTheDocument();
    });

    it("should display an error message when the API call fails", async () => {
        window.fetch = vi.fn(() => Promise.reject(new Error("Network error"))) as any;

        render(<WeatherApp />);
        expect(await screen.findByText(/Fel:/)).toBeInTheDocument();
    });

    it("should handle API returning malformed data", async () => {
        window.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve({}) // Missing fields
            })
        ) as any;

        render(<WeatherApp />);
        expect(await screen.findByText(/Fel:/)).toBeInTheDocument();
    });

    it('should display an error message when API returns malformed data', async () => {
        globalThis.fetch = vi.fn(() =>
            Promise.resolve({
                json: () => Promise.resolve({ name: "Stokholm" }), // missing main.temp and weather[0].description
            })
        ) as any;

        render(<WeatherApp />);
        expect(await screen.findByText('Fel: Kunde inte hämta väderdata.')).toBeInTheDocument();
    });
});
