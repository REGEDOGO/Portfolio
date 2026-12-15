"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandMark } from "./Ornaments";
import { site } from "@/config/site";

export default function Footer() {
  const [year, setYear] = useState(2026);
  const { owner } = site;
  const telHref = `tel:${owner.phone.replace(/[^\d+]/g, "")}`;

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandMark letter={owner.initials} />
            <div>
              <p className="f-name">
                {owner.firstName} {owner.lastName}
              </p>
              <p className="f-role">{owner.role}</p>
            </div>
          </div>

          <nav className="footer-links" aria-label="Nawigacja stopki">
            <a href="#projekty">Realizacje</a>
            <a href="#opinie">
              {site.testimonials.length === 1 ? "Opinia" : "Opinie"}
            </a>
            <a href="#oferta">Oferta</a>
            <a href="#kontakt">Kontakt</a>
            <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="f-line">
            © {year} {owner.firstName} {owner.lastName}. Portfolio i oferta
            tworzenia stron internetowych.
          </p>

          <div className="footer-direct">
            <a href={`mailto:${owner.email}`} className="text-link">
              {owner.email}
            </a>
            <a href={telHref} className="text-link">
              {owner.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
