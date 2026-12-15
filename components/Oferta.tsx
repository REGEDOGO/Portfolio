"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProcessTimeline from "./ProcessTimeline";
import { site, type Offer } from "@/config/site";

export default function Oferta() {
  const [plain, setPlain] = useState(false);
  const [openDetail, setOpenDetail] = useState<number | null>(0);

  const handleSelectOffer = (offer: Offer) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:select-offer", {
        detail: { name: offer.name, price: offer.price },
      })
    );
    const contactEl = document.getElementById("kontakt");
    if (contactEl) {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      contactEl.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <section id="oferta" className="section section--ruled">
      <div className="container">
        <Reveal className="oferta-header">
          <SectionHeading
            title="Oferta i cennik"
            lead="Przejrzysty zakres prac oraz kwoty wyjściowe dla poszczególnych typów stron i sklepów."
          />

          <div className="segmented-control" role="group" aria-label="Tryb opisów cennika">
            <button
              type="button"
              aria-pressed={!plain}
              className={!plain ? "seg-btn active" : "seg-btn"}
              onClick={() => setPlain(false)}
            >
              Zakres techniczny
            </button>
            <button
              type="button"
              aria-pressed={plain}
              className={plain ? "seg-btn active" : "seg-btn"}
              onClick={() => setPlain(true)}
            >
              Potocznie mówiąc
            </button>
          </div>
        </Reveal>

        <Reveal delay={80} className="tablewrap">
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
                <th scope="col" className="c-action-h">
                  <span className="sr-only">Wybierz pakiet</span>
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
                  <td className="c-action">
                    <button
                      type="button"
                      className="btn btn-secondary offer-select-btn"
                      onClick={() => handleSelectOffer(offer)}
                    >
                      Wybierz
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal delay={110}>
          <p className="price-note">
            Ceny od podanych kwot. Niższe stawki wynikają z bezpośredniej
            współpracy bez marży agencyjnej oraz braku 23% VAT. Kliknij
            „Wybierz”, aby przenieść pakiet do formularza kontaktowego.
          </p>
        </Reveal>

        <Reveal delay={130} className="faq-block">
          <h3 className="subsection-title">
            Szczegóły rozliczenia i warunki współpracy
          </h3>
          <div className="faq-accordion">
            {site.pricingDetails.map((detail, idx) => {
              const isOpen = openDetail === idx;
              return (
                <div
                  key={detail.label}
                  className={isOpen ? "faq-item is-open" : "faq-item"}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-btn-${idx}`}
                    onClick={() => setOpenDetail(isOpen ? null : idx)}
                  >
                    <span className="faq-title">{detail.title}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M6 9 L12 15 L18 9"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-text">{detail.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={140} className="process-block">
          <ProcessTimeline steps={site.processSteps} />
        </Reveal>
      </div>
    </section>
  );
}
