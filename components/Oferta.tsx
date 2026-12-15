"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { site } from "@/config/site";

export default function Oferta() {
  const [plain, setPlain] = useState(false);

  return (
    <section id="oferta" className="section section--ruled">
      <div className="container">
        <div className="oferta-header">
          <SectionHeading
            title="Oferta i cennik"
            lead="Przejrzysty zakres prac oraz kwoty wyjściowe dla poszczególnych typów stron i sklepów."
          />

          <div className="cennik-toolbar">
            <span className="plain-hint">
              {plain
                ? "Wersja bez technicznych skrótów"
                : "Wolisz opis bez skrótów jak CMS czy SEO?"}
            </span>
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
        </div>

        <div className="tablewrap">
          <table className="cennik">
            <thead>
              <tr>
                <th scope="col">{plain ? "Rodzaj strony" : "Usługa"}</th>
                <th scope="col">
                  {plain ? "Co dokładnie dostajesz" : "Zakres prac"}
                </th>
                <th scope="col" className="c-price-h">
                  Cena wyjściowa
                </th>
              </tr>
            </thead>
            <tbody>
              {site.offers.map((offer) => (
                <tr
                  key={offer.name}
                  className={offer.featured ? "featured" : undefined}
                >
                  <td className="c-name-cell">
                    <span className="c-name">
                      {plain ? offer.plainName : offer.name}
                    </span>
                    {offer.featured ? (
                      <span className="offer-badge">Najczęściej wybierana</span>
                    ) : null}
                  </td>
                  <td className="c-scope">
                    {plain ? offer.plainScope : offer.scope}
                  </td>
                  <td className="c-price">{offer.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="price-note">
          Ceny od podanych kwot. Niższe stawki wynikają z bezpośredniej
          współpracy bez marży agencyjnej oraz braku 23% VAT. Dokładną wycenę
          przygotowuję po poznaniu zakresu prac i wymagań.
        </p>

        <dl className="pricing-details">
          {site.pricingDetails.map((detail) => (
            <div key={detail.label} className="pd-item">
              <dt className="pd-title">{detail.title}</dt>
              <dd className="pd-text">{detail.text}</dd>
            </div>
          ))}
        </dl>

        <div className="process-block">
          <h3 className="subsection-title">Etapy współpracy</h3>
          <ol className="process-grid">
            {site.process.map((step, i) => (
              <li key={step} className="process-step">
                <span className="process-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="process-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
