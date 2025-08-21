import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("should renders headline", () => {
    render(<App />);
    expect(
      screen.getByText((_, element) => 
        element !== null &&
        element.textContent?.replace(/\s+/g, ' ').trim() === 'Weather App'
      )
    ).toBeInTheDocument();
  });
});
