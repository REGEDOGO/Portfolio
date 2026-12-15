"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Lightbox from "./Lightbox";
import KontaktForm from "./KontaktForm";
import { site } from "@/config/site";

const MESSAGE_TIPS = [
  {
    title: "Typ strony lub projektu",
    desc: "Wizytówka, landing page, strona firmowa, sklep czy narzędzie na zamówienie.",
  },
  {
    title: "Zakres i potrzebne funkcje",
    desc: "Orientacyjna liczba podstron, galeria, formularz, aktualności, rezerwacje lub płatności.",
  },
  {
    title: "Gotowe materiały",
    desc: "Czy masz już teksty, zdjęcia, logo albo linki do stron, które Ci się podobają.",
  },
  {
    title: "Planowany termin i budżet",
    desc: "Na kiedy strona ma działać oraz jaki budżet wstępnie zakładasz.",
  },
];

export default function Kontakt() {
  const { owner } = site;
  const waNumber = owner.phone.replace(/\D/g, "");
  const telHref = `tel:${owner.phone.replace(/[^\d+]/g, "")}`;
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <section id="kontakt" className="section section--tinted">
      <div className="container">
        <SectionHeading
          title="Porozmawiajmy o Twojej stronie"
          lead="Opisz krótko, czego potrzebujesz, a wrócę z konkretną propozycją i wyceną. Odpowiadam zwykle w ciągu 24 godzin w dni robocze."
        />

        <div className="kontakt-layout">
          <aside className="kontakt-aside">
            <div className="kontakt-author">
              {owner.photo ? (
                <button
                  type="button"
                  className="author-photo-btn"
                  onClick={() => setPhotoOpen(true)}
                  aria-label={`Powiększ zdjęcie: ${owner.firstName} ${owner.lastName}`}
                >
                  <img
                    src={owner.photo}
                    alt={`${owner.firstName} ${owner.lastName}`}
                    width={768}
                    height={1024}
                    className="author-photo"
                  />
                </button>
              ) : null}

              <div className="author-meta">
                <h3 className="author-name">
                  {owner.firstName} {owner.lastName}
                </h3>
                <p className="author-role">{owner.role}</p>
              </div>
            </div>

            <p className="author-bio">{owner.description}</p>

            <dl className="contact-channels">
              <div className="channel-row">
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${owner.email}`} className="text-link">
                    {owner.email}
                  </a>
                </dd>
              </div>
              <div className="channel-row">
                <dt>Telefon</dt>
                <dd>
                  <a href={telHref} className="text-link">
                    {owner.phone}
                  </a>
                </dd>
              </div>
              <div className="channel-row">
                <dt>WhatsApp</dt>
                <dd>
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Rozpocznij rozmowę
                  </a>
                </dd>
              </div>
              <div className="channel-row">
                <dt>Czas odpowiedzi</dt>
                <dd>Zwykle w ciągu 24 godzin w dni robocze</dd>
              </div>
            </dl>

            <div className="kontakt-tips">
              <h3 className="tips-title">O czym warto wspomnieć w wiadomości</h3>
              <ul className="tips-list">
                {MESSAGE_TIPS.map((tip) => (
                  <li key={tip.title}>
                    <strong>{tip.title}: </strong>
                    <span>{tip.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="k-rodo">
              Dane z formularza oraz wiadomości e-mail, SMS lub WhatsApp służą
              wyłącznie do odpowiedzi na zapytanie (RODO). Strona nie używa
              śledzących plików cookies.{" "}
              <Link href="/polityka-prywatnosci" className="text-link">
                Polityka prywatności i cookies
              </Link>
              .
            </p>
          </aside>

          <KontaktForm />
        </div>
      </div>

      {owner.photo ? (
        <Lightbox
          src={photoOpen ? owner.photo : null}
          alt={`Zdjęcie: ${owner.firstName} ${owner.lastName}`}
          caption={`${owner.firstName} ${owner.lastName}`}
          onClose={() => setPhotoOpen(false)}
        />
      ) : null}
    </section>
  );
}
