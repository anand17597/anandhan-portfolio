"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "anand-portfolio-theme";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  const media = window.matchMedia?.("(prefers-color-scheme: dark)");
  media?.addEventListener?.("change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    media?.removeEventListener?.("change", callback);
  };
}

function getSnapshot() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getServerSnapshot() {
  return "light";
}

/**
 * Accessible light/dark theme toggle integrated with `:root[data-theme]`.
 */
export default function ThemeToggle() {
  const resolvedTheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [override, setOverride] = useState(null);
  const activeTheme = override ?? resolvedTheme;

  useEffect(() => {
    if (override === "light" || override === "dark") {
      document.documentElement.setAttribute("data-theme", override);
      window.localStorage.setItem(STORAGE_KEY, override);
    } else {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        document.documentElement.setAttribute("data-theme", saved);
      }
    }
  }, [override]);

  function toggleTheme() {
    const next = activeTheme === "dark" ? "light" : "dark";
    setOverride(next);
  }

  return (
    <button
      type="button"
      className="theme-btn"
      onClick={toggleTheme}
      aria-label={`Switch to ${activeTheme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${activeTheme === "dark" ? "light" : "dark"} mode`}
    >
      {activeTheme === "dark" ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  );
}
