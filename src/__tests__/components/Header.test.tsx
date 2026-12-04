import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { BrowserRouter } from "react-router";

import Header from "../../components/Header";
import { LanguageProvider } from "../../context/LanguageProvider";
import { ThemeProvider } from "../../context/ThemeProvider";

const renderHeader = () =>
  render(
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <Header />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>,
  );

describe("Header component", () => {
  it("renders without crashing", () => {
    renderHeader();
    // Check for a generic header element
    const header = screen.getByRole("logo");
    expect(header).toBeInTheDocument();
  });

  it("displays the site title", () => {
    renderHeader();
    // Assuming the header contains a site title
    const title = screen.getByText(/scientific officer/i);
    expect(title).toBeInTheDocument();
  });

  it("contains navigation links", () => {
    renderHeader();
    // Assuming there are navigation links
    const navigationRegions = screen.getAllByRole("navigation");
    expect(navigationRegions.length).toBeGreaterThan(0);
  });
});
