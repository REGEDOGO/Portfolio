"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { MiniCrest } from "./Ornaments";
import { site } from "@/config/site";

const LINKS = [
  { href: "#start", label: "Start" },
  { href: "#oferta", label: "Oferta" },
  { href: "#projekty", label: "Projekty" },
  { href: "#opinie", label: site.testimonials.length === 1 ? "Opinia" : "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("start");
  const { scrollYProgress } = useScroll();

  // cień/tło nawigacji po przewinięciu
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // podświetlenie aktywnej sekcji
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // blokada przewijania przy otwartym menu mobilnym
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* pasek postępu przewijania */}
      <motion.div
        className="progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <header className={scrolled ? "navbar scrolled" : "navbar"}>
        <div className="nav-inner">
          <a href="#start" className="brand" aria-label="Przejdź na początek">
            <MiniCrest letter={site.owner.initials.charAt(0)} />
            <span>
              {site.owner.firstName} {site.owner.lastName}
            </span>
          </a>

          <nav className="nav-links" aria-label="Nawigacja główna">
            {LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={active === href.slice(1) ? "nav-link active" : "nav-link"}
              >
                {label}
              </a>
            ))}
          </nav>

          <button
            className={open ? "burger open" : "burger"}
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.nav
            className="mobile-menu"
            aria-label="Nawigacja mobilna"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            {LINKS.map(({ href, label }, i) => (
              <motion.a
                key={href}
                href={href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i }}
                onClick={() => setOpen(false)}
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
