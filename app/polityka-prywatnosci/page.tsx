import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Polityka prywatności i cookies | ${site.owner.firstName} ${site.owner.lastName}`,
  description:
    "Informacje o przetwarzaniu danych osobowych (RODO) oraz plikach cookies na stronie portfolio.",
};

export default function PolitykaPrywatnosciPage() {
  const { owner } = site;
  const telHref = `tel:${owner.phone.replace(/[^\d+]/g, "")}`;

  return (
    <main className="legal-page">
      <div className="container">
        <div className="legal-back">
          <Link href="/" className="btn btn-secondary">
            Powrót na stronę główną
          </Link>
        </div>

        <article className="legal-card">
          <header className="legal-head">
            <h1 className="h2">Polityka prywatności i plików cookies</h1>
            <p className="lead">
              Zasady przetwarzania danych osobowych (RODO) i kwestie techniczne
              związane z działaniem tej strony.
            </p>
          </header>

          <div className="legal-body">
            <section>
              <h2>1. Administrator danych</h2>
              <p>
                Administratorem danych osobowych przekazywanych dobrowolnie
                podczas kontaktu jest{" "}
                <strong>
                  {owner.firstName} {owner.lastName}
                </strong>
                . W sprawach związanych z ochroną danych osobowych możesz
                skontaktować się bezpośrednio pod adresem e-mail:{" "}
                <a href={`mailto:${owner.email}`} className="text-link">
                  {owner.email}
                </a>{" "}
                lub telefonicznie:{" "}
                <a href={telHref} className="text-link">
                  {owner.phone}
                </a>
                .
              </p>
            </section>

            <section>
              <h2>2. Zakres, cel i podmioty przetwarzające dane</h2>
              <p>
                Dane osobowe (imię i nazwisko, adres e-mail, opcjonalny numer
                telefonu oraz treść wiadomości) przekazywane za pośrednictwem
                formularza kontaktowego na stronie lub bezpośrednio przez e-mail,
                SMS bądź WhatsApp są przetwarzane wyłącznie w celu:
              </p>
              <ul>
                <li>
                  udzielenia odpowiedzi na Twoje zapytanie i przygotowania
                  wyceny projektu,
                </li>
                <li>
                  realizacji ewentualnej współpracy (art. 6 ust. 1 lit. b oraz
                  lit. f RODO).
                </li>
              </ul>
              <p className="legal-sublead">
                W obsłudze technicznej zapytań uczestniczą następujące podmioty:
              </p>
              <ul>
                <li>
                  <strong>FormSubmit</strong> (formsubmit.co): przekazuje
                  technicznie treść wiadomości wysłanej przez formularz
                  kontaktowy na skrzynkę e-mail administratora,
                </li>
                <li>
                  <strong>Google Ireland Limited / Google LLC (Gmail)</strong>:
                  dostawca poczty e-mail, na której odbierana i przechowywana
                  jest korespondencja,
                </li>
                <li>
                  <strong>WhatsApp Ireland Limited (Meta)</strong>: wyłącznie,
                  jeśli sam wybierzesz kontakt za pośrednictwem komunikatora
                  WhatsApp,
                </li>
                <li>
                  <strong>dostawca hostingu strony</strong>: w zakresie
                  standardowych logów technicznych serwera.
                </li>
              </ul>
              <p className="legal-sublead">
                W związku z korzystaniem z usług dostawców technologicznych (np.
                Google, FormSubmit) dane mogą być przekazywane poza Europejski
                Obszar Gospodarczy (w tym do USA) z zastosowaniem standardowych
                klauzul umownych lub ram ochrony danych UE i USA.
              </p>
            </section>

            <section>
              <h2>3. Okres przechowywania danych</h2>
              <p>
                Dane z formularza kontaktowego oraz korespondencji e-mail, SMS
                lub WhatsApp są przechowywane przez czas prowadzenia rozmów oraz
                maksymalnie do{" "}
                <strong>12 miesięcy od ostatniego kontaktu</strong>, jeśli nie
                dojdzie do współpracy (chyba że wcześniej poprosisz o ich
                usunięcie). W przypadku podjęcia współpracy dane są przechowywane
                przez okres realizacji zlecenia, a następnie przez czas wymagany
                przepisami prawa (w szczególności podatkowymi oraz dotyczącymi
                przedawnienia roszczeń). Dane nie są sprzedawane, profilowane
                ani udostępniane podmiotom trzecim w celach marketingowych.
              </p>
            </section>

            <section>
              <h2>4. Twoje prawa</h2>
              <p>
                Masz prawo dostępu do swoich danych, ich sprostowania,
                usunięcia, ograniczenia przetwarzania oraz wniesienia sprzeciwu. W
                celu realizacji tych praw wystarczy napisać na adres{" "}
                <a href={`mailto:${owner.email}`} className="text-link">
                  {owner.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2>5. Pliki cookies i logi techniczne</h2>
              <p>
                Ta strona portfolio{" "}
                <strong>
                  nie wykorzystuje reklamowych ani śledzących plików cookies
                </strong>{" "}
                (brak pikseli reklamowych, skryptów analitycznych i narzędzi
                profilujących). Podczas przeglądania mogą być przetwarzane
                jedynie standardowe, niezbędne dane techniczne po stronie
                dostawcy hostingu (np. adres IP w logach serwera w celach
                bezpieczeństwa i utrzymania ciągłości działania strony).
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
