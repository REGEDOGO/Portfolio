"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { OrnateCorners } from "./Ornaments";
import Lightbox from "./Lightbox";
import KontaktForm from "./KontaktForm";
import { site } from "@/config/site";

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 6.5 L12 13.5 L21 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3.5 C5.6 3.5 4.5 4.6 4.5 6 L4.5 8 C4.5 14 9 18.5 15 18.5 L17 18.5 C18.4 18.5 19.5 17.4 19.5 16 L19.5 14.2 C19.5 13.7 19.2 13.3 18.8 13.1 L15.6 11.7 C15.2 11.5 14.7 11.6 14.4 11.9 L13.3 13 C11.5 12 12 12.5 11 11.5 C10 10.5 10.5 11 9.5 9.2 L10.6 8.1 C10.9 7.8 11 7.3 10.8 6.9 L9.4 3.7 C9.2 3.3 8.8 3 8.4 3 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5 C6.8 3.5 2.5 7.2 2.5 11.8 C2.5 14.2 3.7 16.4 5.6 17.9 L5 21.5 L9 19.4 C9.9 19.7 10.9 19.8 12 19.8 C17.2 19.8 21.5 16.1 21.5 11.6 C21.5 7.2 17.2 3.5 12 3.5 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 11.5 h.01 M12 11.5 h.01 M16 11.5 h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Kontakt() {
  const { owner } = site;
  const waNumber = owner.phone.replace(/\D/g, "");
  const telHref = `tel:${owner.phone.replace(/[^\d+]/g, "")}`;
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <section id="kontakt" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Kontakt"
          title="Napisz do mnie"
          lead="Masz pomysł na stronę albo pytanie o wycenę? Najszybciej dogadamy się przez wiadomość — odpowiadam zwykle w ciągu 24 godzin w dni robocze."
        />

        <Reveal>
          <div className="kontakt-panel frame">
            <OrnateCorners />

            {/* zdjęcie */}
            <div className="k-photo">
              <div className="portrait">
                {owner.photo ? (
                  <button
                    type="button"
                    className="portrait-btn"
                    onClick={() => setPhotoOpen(true)}
                    aria-label={`Powiększ zdjęcie — ${owner.firstName} ${owner.lastName}`}
                  >
                    <img src={owner.photo} alt={`Zdjęcie — ${owner.firstName} ${owner.lastName}`} />
                    <span className="img-zoom-hint" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Pełny ekran
                    </span>
                  </button>
                ) : (
                  <>
                    <span className="ph-glyph">{owner.initials}</span>
                    <span className="ph-caption">Tu wstawię swoje zdjęcie</span>
                  </>
                )}
              </div>
              <p className="portrait-note">
                {owner.photo
                  ? `${owner.firstName} ${owner.lastName}`
                  : "Wgraj zdjęcie do folderu public i wpisz ścieżkę w pliku config/site.ts"}
              </p>
            </div>

            {/* dane kontaktowe w układzie tabeli */}
            <div className="k-info">
              <motion.div
                className="krow"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="klabel">Imię i nazwisko</span>
                <span className="kval">
                  {owner.firstName} {owner.lastName}
                </span>
              </motion.div>

              <motion.div
                className="krow"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                <span className="klabel">Krótki opis</span>
                <span className="kval kval-text">{owner.description}</span>
              </motion.div>

              <motion.div
                className="krow"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.16 }}
              >
                <span className="klabel">E-mail</span>
                <span className="kval">
                  <a href={`mailto:${owner.email}`} className="klink">
                    <MailIcon />
                    {owner.email}
                  </a>
                </span>
              </motion.div>

              <motion.div
                className="krow"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.24 }}
              >
                <span className="klabel">Telefon</span>
                <span className="kval">
                  <a href={telHref} className="klink">
                    <PhoneIcon />
                    {owner.phone}
                  </a>
                </span>
              </motion.div>

              <motion.div
                className="krow"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.32 }}
              >
                <span className="klabel">Preferencja</span>
                <span className="kval kval-text">
                  <span
                    style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
                  >
                    <ChatIcon />
                    Najlepiej kontakt mailowy — ewentualnie wiadomości SMS / WhatsApp
                  </span>
                </span>
              </motion.div>

              <motion.div
                className="k-actions"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <a className="btn btn-primary" href={`mailto:${owner.email}`}>
                  Napisz e-mail
                </a>
                <a
                  className="btn btn-ghost"
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </motion.div>

              <p className="k-rodo">
                Dane przekazane przez formularz poniżej lub bezpośrednio przez e-mail, SMS /
                WhatsApp służą wyłącznie do odpowiedzi na zapytanie (RODO). Strona nie używa
                śledzących plików cookies.{" "}
                <Link href="/polityka-prywatnosci" className="k-rodo-link">
                  Polityka prywatności i cookies →
                </Link>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <KontaktForm />
        </Reveal>
      </div>

      {owner.photo ? (
        <Lightbox
          src={photoOpen ? owner.photo : null}
          alt={`Zdjęcie — ${owner.firstName} ${owner.lastName}`}
          caption={`${owner.firstName} ${owner.lastName}`}
          onClose={() => setPhotoOpen(false)}
        />
      ) : null}
    </section>
  );
}
