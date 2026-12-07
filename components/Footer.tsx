"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flourish, MiniCrest } from "./Ornaments";
import { site } from "@/config/site";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <MiniCrest letter={site.owner.initials.charAt(0)} />
        <p className="f-name">
          {site.owner.firstName} {site.owner.lastName}
        </p>
        <Flourish className="flourish" />
        <p className="f-motto">„{site.hero.motto}”</p>
        <nav className="footer-links" aria-label="Nawigacja stopki">
          <a href="#oferta">Oferta</a>
          <a href="#projekty">Projekty</a>
          <a href="#opinie">Opinie</a>
          <a href="#kontakt">Kontakt</a>
          <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
        </nav>
        <p className="f-line">
          © {year} {site.owner.firstName} {site.owner.lastName} · Portfolio · Wszystkie prawa zastrzeżone
        </p>
      </div>
    </footer>
  );
}
