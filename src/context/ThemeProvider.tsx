import { useCallback, useEffect, useMemo, useState } from "react";

import {
  SUPPORTED_THEMES,
  ThemeContext,
  type Theme,
} from "./ThemeContext";

const THEME_STORAGE_KEY = "scientific-officer-theme";
const DEFAULT_THEME: Theme = "light";

const getStoredTheme = (): Theme => {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return SUPPORTED_THEMES.includes(storedTheme as Theme)
      ? (storedTheme as Theme)
      : DEFAULT_THEME;
  } catch (error) {
    console.error("Failed to read the saved theme:", error);
    return DEFAULT_THEME;
  }
};

export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [theme, setTheme] = useState<Theme>(getStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Failed to save the selected theme:", error);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
