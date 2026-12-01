import { createContext } from "react";

export const SUPPORTED_THEMES = ["light", "dark"] as const;

export type Theme = (typeof SUPPORTED_THEMES)[number];

export type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);
