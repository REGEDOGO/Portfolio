"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { OrnateCorners } from "./Ornaments";
import { site } from "@/config/site";

const MESSAGE_TIPS = [
  {
    title: "Typ strony lub projektu",
    desc: "Wizytówka, landing page, strona firmowa, sklep czy aplikacja na zamówienie?",
  },
  {
    title: "Zakres i potrzebne funkcje",
    desc: "Orientacyjna liczba podstron, galeria, formularz, blog, rezerwacje lub płatności.",
  },
  {
    title: "Gotowe materiały i inspiracje",
    desc: "Czy masz już teksty, zdjęcia, logo albo linki do stron, które Ci się podobają?",
  },
  {
    title: "Termin i budżet",
    desc: "Na kiedy potrzebujesz gotowej strony oraz jaki budżet wstępnie zakładasz.",
  },
];

type SubmitState = "idle" | "sending" | "sent" | "error";

export default function KontaktForm() {
  const { owner } = site;
  const [tipsOpen, setTipsOpen] = useState(false);
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");

  const openTips = () => {
    if (!tipsOpen) setTipsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honey) return; // prosty filtr antyspamowy

    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(owner.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Imię_i_nazwisko: name.trim(),
            Email: email.trim(),
            Telefon: phone.trim() || "Nie podano",
            Temat: subject.trim(),
            Wiadomość: message.trim(),
            _subject: `[Portfolio] ${subject.trim()} — ${name.trim()}`,
            _replyto: email.trim(),
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === "false")) {
        throw new Error(
          (data && typeof data.message === "string" && data.message) ||
            "Nie udało się wysłać wiadomości."
        );
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setConsent(false);
    } catch {
      setStatus("error");
      setErrorMsg(
        `Nie udało się wysłać wiadomości automatycznie. Napisz proszę bezpośrednio na ${owner.email}.`
      );
    }
  };

  return (
    <div className="kform-section">
      <div className={tipsOpen ? "kform-stage kform-stage--open" : "kform-stage"}>
        {/* wysuwany panel podpowiedzi po lewej (tylko na większych ekranach) */}
        <div className="kform-tips-slot" aria-hidden={!tipsOpen}>
          <AnimatePresence>
            {tipsOpen ? (
              <motion.aside
                key="kform-tips"
                className="kform-tips frame"
                aria-label="Podpowiedzi co zawrzeć w wiadomości"
                initial={{ opacity: 0, x: 48, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 36, scale: 0.98 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <OrnateCorners />
                <div className="kform-tips-head">
                  <div>
                    <span className="eyebrow kform-tips-eyebrow">Podpowiedź</span>
                    <h3 className="kform-tips-title">Co warto zawrzeć w wiadomości?</h3>
                  </div>
                  <button
                    type="button"
                    className="kform-tips-close"
                    onClick={() => setTipsOpen(false)}
                    aria-label="Schowaj podpowiedzi"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M6 6 L18 18 M18 6 L6 18"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <ul className="kform-tips-list">
                  {MESSAGE_TIPS.map((tip) => (
                    <li key={tip.title}>
                      <strong>{tip.title}</strong>
                      <span>{tip.desc}</span>
                    </li>
                  ))}
                </ul>

                <p className="kform-tips-foot">
                  Nie musisz znać wszystkich szczegółów — wystarczy krótki opis pomysłu, a resztę
                  ustalimy wspólnie.
                </p>
              </motion.aside>
            ) : null}
          </AnimatePresence>
        </div>

        {/* główny formularz kontaktowy */}
        <motion.div layout className="kform-card frame" transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
          <OrnateCorners />

          <div className="kform-header">
            <span className="eyebrow">Formularz kontaktowy</span>
            <h3 className="kform-title">Wyślij wiadomość bezpośrednio ze strony</h3>
            <p className="kform-subtitle">
              Wiadomość trafi od razu na mój adres e-mail ({owner.email}).
            </p>
          </div>

          {status === "sent" ? (
            <motion.div
              className="kform-feedback kform-feedback--ok"
              role="status"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h4>Dziękuję! Wiadomość została wysłana.</h4>
              <p>Odpowiem najszybciej jak to możliwe — zwykle w ciągu 24 godzin w dni robocze.</p>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setStatus("idle")}
              >
                Wyślij kolejną wiadomość
              </button>
            </motion.div>
          ) : (
            <form className="kform" onSubmit={handleSubmit}>
              {/* ukryte pole antyspamowe */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="kform-honey"
                aria-hidden="true"
              />

              <div className="kform-row">
                <label className="kfield">
                  <span className="kfield-label">Imię i nazwisko *</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="np. Jan Kowalski"
                    value={name}
                    onFocus={openTips}
                    onClick={openTips}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="kfield">
                  <span className="kfield-label">Adres e-mail *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="twoj@email.pl"
                    value={email}
                    onFocus={openTips}
                    onClick={openTips}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
              </div>

              <div className="kform-row">
                <label className="kfield">
                  <span className="kfield-label">Telefon / WhatsApp (opcjonalnie)</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+48 600 000 000"
                    value={phone}
                    onFocus={openTips}
                    onClick={openTips}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>

                <label className="kfield">
                  <span className="kfield-label">Temat *</span>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="np. Strona firmowa / wycena"
                    value={subject}
                    onFocus={openTips}
                    onClick={openTips}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </label>
              </div>

              <label className="kfield">
                <span className="kfield-label">Wiadomość *</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Opisz krótko, jakiej strony potrzebujesz..."
                  value={message}
                  onFocus={openTips}
                  onClick={openTips}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <label className="kform-consent">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onFocus={openTips}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  Wyrażam zgodę na przetwarzanie podanych danych w celu odpowiedzi na zapytanie
                  zgodnie z{" "}
                  <Link href="/polityka-prywatnosci" className="k-rodo-link">
                    Polityką prywatności i cookies
                  </Link>
                  .
                </span>
              </label>

              {status === "error" ? (
                <p className="kform-feedback kform-feedback--err" role="alert">
                  {errorMsg}
                </p>
              ) : null}

              <div className="kform-submit">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Wysyłanie..." : "Wyślij wiadomość →"}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
