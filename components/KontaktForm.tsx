"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";

type SubmitState = "idle" | "sending" | "sent" | "error";

const QUICK_TOPICS = [
  "Strona wizytówka",
  "Landing page",
  "Strona firmowa",
  "Sklep internetowy",
  "Inny projekt",
];

export default function KontaktForm() {
  const { owner } = site;
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [selectedChip, setSelectedChip] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");

  useEffect(() => {
    const onSelectOffer = (e: Event) => {
      const custom = e as CustomEvent<{ name: string; price: string }>;
      if (!custom.detail) return;
      const { name: offerName, price } = custom.detail;
      setSelectedChip(offerName);
      setSubject(`${offerName} (${price}): zapytanie o wycenę`);
      if (status === "sent") setStatus("idle");
    };

    window.addEventListener("portfolio:select-offer", onSelectOffer);
    return () =>
      window.removeEventListener("portfolio:select-offer", onSelectOffer);
  }, [status]);

  const handleQuickTopic = (topic: string) => {
    setSelectedChip(topic);
    const matchingOffer = site.offers.find((o) => o.name === topic);
    if (matchingOffer) {
      setSubject(
        `${matchingOffer.name} (${matchingOffer.price}): zapytanie o wycenę`
      );
    } else {
      setSubject("Projekt indywidualny: zapytanie o wycenę");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honey) return;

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
            _subject: `[Portfolio] ${subject.trim()} | ${name.trim()}`,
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
      setSelectedChip(null);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setConsent(false);
    } catch {
      setStatus("error");
      setErrorMsg(
        `Nie udało się wysłać wiadomości automatycznie. Napisz bezpośrednio na adres ${owner.email}.`
      );
    }
  };

  return (
    <div className="kform-card">
      <div className="kform-header">
        <h3 className="kform-title">Wyślij wiadomość ze strony</h3>
        <p className="kform-subtitle">
          Wiadomość trafi bezpośrednio na skrzynkę {owner.email}.
        </p>
      </div>

      {status === "sent" ? (
        <div className="kform-feedback kform-feedback--ok" role="status">
          <h4>Dziękuję, wiadomość została wysłana.</h4>
          <p>
            Odpowiem najszybciej jak to możliwe, zwykle w ciągu 24 godzin w dni
            robocze.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setStatus("idle")}
          >
            Wyślij kolejną wiadomość
          </button>
        </div>
      ) : (
        <form className="kform" onSubmit={handleSubmit}>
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

          <div className="quick-topics" role="group" aria-label="Szybki wybór tematu">
            <span className="quick-topics-label">Czego dotyczy zapytanie:</span>
            <div className="quick-topics-list">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={selectedChip === topic}
                  className={
                    selectedChip === topic
                      ? "topic-chip active"
                      : "topic-chip"
                  }
                  onClick={() => handleQuickTopic(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="kform-row">
            <label className="kfield">
              <span className="kfield-label">Imię i nazwisko *</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Jan Kowalski"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="kfield">
              <span className="kfield-label">Adres e-mail *</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="jan@firma.pl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <div className="kform-row">
            <label className="kfield">
              <span className="kfield-label">
                Telefon lub WhatsApp (opcjonalnie)
              </span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+48 600 000 000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>

            <label className="kfield">
              <span className="kfield-label">Temat *</span>
              <input
                type="text"
                name="subject"
                required
                placeholder="Strona firmowa i wycena"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setSelectedChip(null);
                }}
              />
            </label>
          </div>

          <label className="kfield">
            <span className="kfield-label">Wiadomość *</span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Opisz krótko, jakiej strony potrzebujesz i na kiedy planujesz start..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          <label className="kform-consent">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              Wyrażam zgodę na przetwarzanie podanych danych w celu odpowiedzi na
              zapytanie zgodnie z{" "}
              <Link href="/polityka-prywatnosci" className="text-link">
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
              {status === "sending" ? "Wysyłanie..." : "Wyślij wiadomość"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
