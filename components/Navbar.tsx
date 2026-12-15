"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "./Ornaments";
import { site } from "@/config/site";

const LINKS = [
  { href: "#projekty", label: "Realizacje" },
  {
    href: "#opinie",
    label: site.testimonials.length === 1 ? "Opinia" : "Opinie",
  },
  { href: "#oferta", label: "Oferta" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(
              LINKS.some((link) => link.href === `#${id}`) ? id : ""
            );
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ["start", ...LINKS.map(({ href }) => href.slice(1)), "dodatkowe"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    );
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentIsDark = root.dataset.mode
      ? root.dataset.mode === "dark"
      : sysDark;
    const next = currentIsDark ? "light" : "dark";
    const systemMode = sysDark ? "dark" : "light";

    if (next === systemMode) {
      delete root.dataset.mode;
      try {
        localStorage.removeItem("portfolio-theme");
      } catch {
        // brak dostępu do localStorage
      }
    } else {
      root.dataset.mode = next;
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // brak dostępu do localStorage
      }
    }
  };

  return (
    <>
      <header className={scrolled ? "navbar scrolled" : "navbar"}>
        <div className="container nav-inner">
          <a
            href="#start"
            className="brand"
            aria-label={`${site.owner.firstName} ${site.owner.lastName}, strona główna`}
          >
            <BrandMark letter={site.owner.initials} />
            <span>
              {site.owner.firstName} {site.owner.lastName}
            </span>
          </a>

          <nav className="nav-links" aria-label="Nawigacja główna">
            {LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={
                  active === href.slice(1) ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Przełącz motyw jasny lub ciemny"
              title="Przełącz motyw jasny lub ciemny"
            >
              <svg
                className="theme-icon-moon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                className="theme-icon-sun"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <a href="#kontakt" className="btn btn-secondary nav-cta">
              Bezpłatna wycena
            </a>

            <button
              type="button"
              className={open ? "burger open" : "burger"}
              aria-label={open ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <nav
          id="mobile-nav"
          className="mobile-menu"
          aria-label="Nawigacja mobilna"
        >
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="btn btn-primary"
            onClick={() => setOpen(false)}
          >
            Bezpłatna wycena
          </a>
        </nav>
      ) : null}
    </>
  );
}
