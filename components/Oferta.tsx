"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { OrnateCorners } from "./Ornaments";
import { site } from "@/config/site";

export default function Oferta() {
  return (
    <section id="oferta" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Oferta · Cennik"
          title="Strony szyte na miarę"
          lead="Każdy projekt traktuję jak dzieło — od skromnej wizytówki po rozbudowany sklep. Poniżej zakres prac i orientacyjne ceny dla poszczególnych typów stron."
        />

        {/* tabela cen — ekran desktopowy */}
        <Reveal>
          <div className="tablewrap frame">
            <OrnateCorners />
            <table className="cennik">
              <thead>
                <tr>
                  <th scope="col">Usługa</th>
                  <th scope="col">Zakres prac</th>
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
                    <td>
                      <span className="c-name">
                        {offer.name}
                        {offer.featured ? (
                          <span className="badge">Wybierana najczęściej</span>
                        ) : null}
                      </span>
                    </td>
                    <td className="c-scope">{offer.scope}</td>
                    <td className="c-price">{offer.price}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* karty cen — urządzenia mobilne */}
        <div className="offers-cards">
          {site.offers.map((offer, i) => (
            <Reveal key={offer.name} delay={i * 0.06}>
              <div className="offer-card frame">
                <OrnateCorners />
                <div className="oc-top">
                  <span className="oc-name">
                    {offer.name}
                    {offer.featured ? (
                      <span className="badge">Najczęściej</span>
                    ) : null}
                  </span>
                  <span className="oc-price">{offer.price}</span>
                </div>
                <p className="oc-scope">{offer.scope}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="price-note">
            Ceny orientacyjne — ostateczna wycena po ustaleniu zakresu prac i wymagań.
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
