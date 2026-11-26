"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import ThemeToggle from "./ThemeToggle";

function subscribeScroll(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrollSnapshot() {
  return window.scrollY > 24;
}

function getServerScrollSnapshot() {
  return false;
}

/**
 * Sticky frosted navigation bar with scroll-spy active section highlighting.
 */
export default function Navbar({ brandName, links }) {
  const [activeId, setActiveId] = useState("about");
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getServerScrollSnapshot,
  );

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [links]);

  return (
    <nav
      className={`nav${scrolled ? " nav-scrolled" : ""}`}
      aria-label="Primary"
    >
      <div className="wrap">
        <a className="logo" href="#top">
          <span className="logo-mark" aria-hidden="true">
            AV
          </span>
          <span className="logo-name">{brandName}</span>
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeId === link.id ? "is-active" : undefined}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
