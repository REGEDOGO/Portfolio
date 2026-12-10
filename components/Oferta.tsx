"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { OrnateCorners } from "./Ornaments";
import { site } from "@/config/site";

export default function Oferta() {
  const [plain, setPlain] = useState(false);

  return (
    <section id="oferta" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Oferta · Cennik"
          title="Strony szyte na miarę"
          lead="Każdy projekt traktuję jak dzieło — od skromnej wizytówki po rozbudowany sklep. Poniżej przykładowy zakres prac i ceny wyjściowe dla poszczególnych typów stron."
        />

        {/* przełącznik języka cennika */}
        <div className="cennik-toolbar">
          <p className="plain-hint">
            {plain
              ? "Wersja bez technicznego żargonu — prosto i po ludzku."
              : "Nieznane skróty jak CMS czy SEO? Kliknij obok, żeby zobaczyć prosty opis."}
          </p>
          <button
            type="button"
            className={plain ? "plain-toggle active" : "plain-toggle"}
            aria-pressed={plain}
            onClick={() => setPlain((v) => !v)}
          >
            <span className="plain-toggle-track" aria-hidden="true">
              <span className="plain-toggle-thumb" />
            </span>
            <span>Potocznie mówiąc</span>
          </button>
        </div>

        {/* tabela cen (responsywna — jedna wersja w DOM dla desktopu i mobile) */}
        <Reveal>
          <div className="tablewrap frame">
            <OrnateCorners />
            <table className="cennik">
              <thead>
                <tr>
                  <th scope="col">{plain ? "Rodzaj strony" : "Usługa"}</th>
                  <th scope="col">{plain ? "Co dokładnie dostajesz" : "Zakres prac"}</th>
                  <th scope="col" className="c-price-h">
                    Cena
                  </th>
                </tr>
              </thead>
              <tbody>
                {site.offers.map((offer, i) => (
                  <motion.tr
                    key={offer.name}
                    className={offer.featured ? "featured" : undefined}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.55, delay: i * 0.07 }}
                  >
                    <td className="c-name-cell">
                      <span className="c-name">
                        {plain ? offer.plainName : offer.name}
                        {offer.featured ? (
                          <span className="badge">Wybierana najczęściej</span>
                        ) : null}
                      </span>
                    </td>
                    <td className="c-scope">{plain ? offer.plainScope : offer.scope}</td>
                    <td className="c-price">{offer.price}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="price-note">
            Ceny od podanych kwot — dokładną wycenę przygotowuję po poznaniu zakresu prac i wymagań.
          </p>
        </Reveal>

        {/* szczegóły wyceny: VAT, czas realizacji, opieka */}
        <div className="pricing-details">
          {site.pricingDetails.map((detail, i) => (
            <motion.div
              key={detail.label}
              className="pd-card frame"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <OrnateCorners />
              <span className="pd-label">{detail.label}</span>
              <h3 className="pd-title">{detail.title}</h3>
              <p className="pd-text">{detail.text}</p>
            </motion.div>
          ))}
        </div>

        {/* przebieg współpracy */}
        <div className="subhead" style={{ marginTop: "clamp(56px, 8vw, 84px)" }}>
          <SectionHeading
            eyebrow="Współpraca krok po kroku"
            title="Przebieg realizacji"
            compact
          />
        </div>

        <ol className="points">
          {site.process.map((step, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {step}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
