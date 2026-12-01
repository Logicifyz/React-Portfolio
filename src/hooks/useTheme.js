import { useState } from "react";

// The initial theme is applied by the inline script in index.html (before first paint).
// This hook reads that state and flips it, saving an explicit choice to localStorage.
export const useTheme = () => {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked (e.g. some private modes); the toggle still works for this visit
    }
    setTheme(next);
  };

  return { theme, toggleTheme };
};
