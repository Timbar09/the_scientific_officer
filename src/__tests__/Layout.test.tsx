import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MemoryRouter, Route, Routes } from "react-router";

import Layout from "../layout";
import { LanguageProvider } from "../context/LanguageProvider";
import { ThemeProvider } from "../context/ThemeProvider";

const renderLayout = () =>
  render(
    <ThemeProvider>
      <LanguageProvider>
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<div>Home Page</div>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </LanguageProvider>
    </ThemeProvider>,
  );

describe("Layout", () => {
  it("renders without crashing", () => {
    renderLayout();
  });
  it("renders the home page by default", () => {
    renderLayout();
    const homePageElement = screen.getByText(
      /For Animal Science Professionals/i,
    );
    expect(homePageElement).toBeInTheDocument();
  });
});
