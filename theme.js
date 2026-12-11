"use strict";

const PortfolioTheme = (() => {
  const key = "sa-theme";

  function resolve() {
    try {
      const stored = localStorage.getItem(key);
      if (stored === "dark" || stored === "light") return stored;
    } catch {
      // The display mode remains usable when storage is unavailable.
    }
    return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function apply(theme, remember = false) {
    document.documentElement.dataset.theme = theme;
    if (remember) {
      try {
        localStorage.setItem(key, theme);
      } catch {
        // Keep the active theme for this page without persistence.
      }
    }
  }

  return { resolve, apply };
})();

PortfolioTheme.apply(PortfolioTheme.resolve());
