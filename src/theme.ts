export type Theme = "light" | "dark";

const STORAGE_KEY = "gi-theme";
const THEME_EVENT = "gi-theme-change";
const THEME_COLOR: Record<Theme, string> = {
  light: "#f7f3ee",
  dark: "#1c0814",
};

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", THEME_COLOR[theme]);
  }

  window.dispatchEvent(new Event(THEME_EVENT));
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore private-mode storage failures; the in-page theme still applies.
  }
  applyTheme(theme);
}

export function toggleTheme(): Theme {
  const next = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

/** Apply the saved theme, defaulting to light on a first visit. */
export function initTheme(): void {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    stored = null;
  }
  applyTheme(isTheme(stored) ? stored : "light");
}

export function subscribeTheme(listener: () => void): () => void {
  window.addEventListener(THEME_EVENT, listener);
  return () => window.removeEventListener(THEME_EVENT, listener);
}
