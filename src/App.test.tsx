import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import App from "./App";

describe("App", () => {
    beforeEach(() => {
      // Moch the fetch function before each test
      globalThis.fetch = vi.fn(() =>
        Promise.resolve({
          json: () =>
            Promise.resolve({
              name: 'Stockholm',
              main: { temp: 22 },
              weather: [{ description: 'Soligt'}],
            }),
        })
      ) as unknown as typeof fetch;
    });

    it('should render headline', async () => {
      render(<App />);

      // Wait fot the headline to appear
      expect(await screen.findByText('Weather App')).toBeInTheDocument();
    })
});
