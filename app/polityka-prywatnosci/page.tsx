import type { Metadata } from "next";
import Link from "next/link";
import { OrnateCorners, Flourish } from "@/components/Ornaments";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Polityka prywatności i cookies — ${site.owner.firstName} ${site.owner.lastName}`,
  description: "Informacje o przetwarzaniu danych osobowych (RODO) oraz plikach cookies na stronie portfolio.",
};

export default function PolitykaPrywatnosciPage() {
  const { owner } = site;
  const telHref = `tel:${owner.phone.replace(/[^\d+]/g, "")}`;

  return (
    <main className="legal-page">
      <div className="container">
        <div className="legal-back">
          <Link href="/" className="btn btn-ghost">
            ← Powrót na stronę główną
          </Link>
        </div>

        <article className="legal-card frame">
          <OrnateCorners />

          <header className="legal-head">
            <p className="eyebrow">RODO · Cookies</p>
            <h1 className="h2">Polityka prywatności i plików cookies</h1>
            <Flourish className="flourish" />
          </header>

          <div className="legal-body">
            <section>
              <h2>1. Administrator danych</h2>
              <p>
                Administratorem danych osobowych przekazywanych dobrowolnie podczas kontaktu jest{" "}
                <strong>
                  {owner.firstName} {owner.lastName}
                </strong>
                . W sprawach związanych z ochroną danych osobowych możesz skontaktować się
                bezpośrednio pod adresem e-mail:{" "}
                <a href={`mailto:${owner.email}`} className="legal-link">
                  {owner.email}
                </a>{" "}
                lub telefonicznie:{" "}
                <a href={telHref} className="legal-link">
                  {owner.phone}
                </a>
                .
              </p>
            </section>

            <section>
              <h2>2. Zakres i cel przetwarzania danych</h2>
              <p>
                Dane osobowe (imię i nazwisko, adres e-mail, opcjonalny numer telefonu oraz treść
                wiadomości) przekazywane za pośrednictwem formularza kontaktowego na stronie
                (obsługiwanego technicznie przez usługę FormSubmit przekazującą wiadomość
                bezpośrednio na skrzynkę e-mail administratora) lub bezpośrednio przez e-mail, SMS
                bądź WhatsApp są przetwarzane wyłącznie w celu:
              </p>
              <ul>
                <li>udzielenia odpowiedzi na Twoje zapytanie i przygotowania wyceny projektu,</li>
                <li>realizacji ewentualnej współpracy (art. 6 ust. 1 lit. b oraz lit. f RODO).</li>
              </ul>
            </section>

            <section>
              <h2>3. Okres przechowywania i odbiorcy danych</h2>
              <p>
                Dane są przechowywane wyłącznie przez czas niezbędny do prowadzenia korespondencji
                lub realizacji zlecenia. Nie są sprzedawane, profilowane ani udostępniane podmiotom
                trzecim w celach marketingowych.
              </p>
            </section>

            <section>
              <h2>4. Twoje prawa</h2>
              <p>
                Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia
                przetwarzania oraz wniesienia sprzeciwu. W celu realizacji tych praw wystarczy
                napisać na adres{" "}
                <a href={`mailto:${owner.email}`} className="legal-link">
                  {owner.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2>5. Pliki cookies i logi techniczne</h2>
              <p>
                Ta strona portfolio <strong>nie wykorzystuje reklamowych ani śledzących plików cookies</strong>{" "}
                (brak pikseli reklamowych i narzędzi profilujących). Podczas przeglądania mogą być
                przetwarzane jedynie standardowe, niezbędne dane techniczne po stronie dostawcy
                hostingu (np. adres IP w logach serwera w celach bezpieczeństwa i utrzymania
                ciągłości działania strony).
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
