// ============================================================================
//  KONFIGURACJA STRONY — wszystkie treści uzupełnisz w tym jednym pliku.
//  Zmień dane poniżej, a strona zaktualizuje się automatycznie.
// ============================================================================

export type Offer = {
  name: string;
  plainName: string;
  scope: string;
  plainScope: string;
  price: string;
  featured?: boolean;
};

export type PricingDetail = {
  label: string;
  title: string;
  text: string;
};

export type HeroFact = {
  label: string;
  value: string;
};

export type HeroHighlight = {
  value: string;
  label: string;
};

export type ProcessStep = {
  shortTitle: string;
  title: string;
  duration: string;
  desc: string;
  deliverable: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
};

export type Project = {
  glyph?: string;
  shortName?: string;
  title: string;
  desc: string;
  note?: string;
  tags: string[];
  url?: string;
  status?: string;
  image?: ProjectImage;
  images?: ProjectImage[];
};

export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
  date?: string;
  result?: string;
};

export const site = {
  // --- Dane właściciela -------------------------------------------------------
  owner: {
    firstName: "Szymon",
    lastName: "Gilner",
    initials: "SG",
    role: "Projektowanie i tworzenie stron internetowych",
    description:
      "Ukończyłem technikum na kierunku technik programista, a obecnie studiuję matematykę na Politechnice Śląskiej. Tworzę strony internetowe i sklepy dla firm z całej Polski, w bezpośrednim kontakcie i bez narzutu agencji.",
    photo: "/zdjecie.jpg" as string | null,
    email: "szymon.gilner.kontakt@gmail.com",
    phone: "+48 787 682 251",
  },

  hero: {
    motto: "Strony i sklepy internetowe dla polskich firm.",
    tagline:
      "Projektuję i koduję bezpośrednio, bez pośredników agencji i bez doliczania 23%\u00A0VAT.",
    highlights: [
      {
        value: "od\u00A01\u00A0000\u00A0zł",
        label: "Cena wyjściowa",
      },
      {
        value: "5 do 20 dni",
        label: "Czas wdrożenia",
      },
      {
        value: "0%\u00A0VAT",
        label: "Bezpośrednia umowa",
      },
    ] as HeroHighlight[],
    facts: [
      {
        label: "Wykształcenie",
        value: "Technik programista, student matematyki na Politechnice Śląskiej",
      },
      {
        label: "Rozliczenie",
        value: "Bez 23%\u00A0VAT (umowa o dzieło lub działalność nierejestrowana)",
      },
      {
        label: "Czas wdrożenia",
        value: "Od 5 do 20 dni roboczych od akceptacji projektu",
      },
    ] as HeroFact[],
  },

  // --- Oferta: tabela cen ----------------------------------------------------
  offers: [
    {
      name: "Strona wizytówka",
      plainName: "Prosta strona o Tobie lub firmie",
      scope:
        "Od 1 do 3 podstron, indywidualny projekt graficzny, formularz kontaktowy, wersja mobilna oraz podstawowe SEO",
      plainScope:
        "Krótka, przejrzysta strona z ofertą i danymi kontaktowymi. Dobrze wygląda na telefonie i łatwiej ją znaleźć w Google.",
      price: "od\u00A01\u00A0000\u00A0zł",
    },
    {
      name: "Landing page",
      plainName: "Strona pod jedną usługę lub reklamę",
      scope:
        "Strona docelowa pod kampanię, sekcje sprzedażowe, konfiguracja formularzy i podpięcie analityki",
      plainScope:
        "Jedna konkretna strona nastawiona na zapytania o wybraną usługę lub produkt, z czytelnym układem i podglądem statystyk odwiedzin.",
      price: "od\u00A01\u00A0200\u00A0zł",
    },
    {
      name: "Strona firmowa",
      plainName: "Rozbudowana strona dla firmy",
      scope:
        "Do 8 podstron, panel CMS do samodzielnej edycji treści, aktualności lub blog, galeria oraz pełna optymalizacja SEO",
      plainScope:
        "Pełna strona z kilkoma zakładkami, galerią zdjęć i aktualnościami. Dostajesz prosty panel, w którym sam zmienisz tekst lub dodasz zdjęcie bez znajomości kodu.",
      price: "od\u00A02\u00A0200\u00A0zł",
      featured: true,
    },
    {
      name: "Sklep internetowy",
      plainName: "Sklep do sprzedaży w internecie",
      scope:
        "Katalog produktów, koszyk, płatności online (BLIK i karta), panel zamówień oraz integracje z kurierami i paczkomatami",
      plainScope:
        "Gotowy sklep, w którym klienci wybierają produkty, płacą online, a Ty wygodnie nadajesz paczki kurierem albo do paczkomatu.",
      price: "od\u00A03\u00A0800\u00A0zł",
    },
    {
      name: "Rozwiązania indywidualne",
      plainName: "Aplikacja lub system na zamówienie",
      scope:
        "Systemy rezerwacji, kalkulatory wycen oraz dedykowane narzędzia webowe przygotowane po analizie potrzeb",
      plainScope:
        "Jeśli potrzebujesz kalendarza rezerwacji wizyt, własnego kalkulatora albo nietypowego narzędzia dla klientów, opowiedz o pomyśle przed wyceną.",
      price: "wycena indywidualna",
    },
  ] as Offer[],

  // --- Szczegóły wyceny (VAT, koszty, warunki współpracy, terminy i opieka) ---
  pricingDetails: [
    {
      label: "Rozliczenie i VAT",
      title: "Bez podatku VAT (23%)",
      text: "Ceny w tabeli to kwoty wyjściowe („od”), a dokładną wycenę przygotowuję po poznaniu zakresu. Nie jestem płatnikiem VAT, więc do uzgodnionej kwoty nie doliczam podatku (umowa o dzieło lub działalność nierejestrowana).",
    },
    {
      label: "Zakres wyceny",
      title: "Co obejmuje cena, a co opłacasz osobno",
      text: "W cenie zawarty jest projekt graficzny, kodowanie, wdrożenie oraz 30 dni wsparcia technicznego po starcie. Domena, hosting oraz ewentualne płatne integracje lub licencje zewnętrzne są opłacane osobno przez klienta, a ja pomagam w ich wyborze i konfiguracji.",
    },
    {
      label: "Warunki współpracy",
      title: "Zaliczka, poprawki i prawa do kodu",
      text: "Współpracę rozpoczynamy po wpłacie zaliczki w wysokości od 30 do 50% ustalonej wyceny. W cenie masz 2 tury poprawek, a pełne prawa do kodu i plików strony przechodzą na Ciebie po opłaceniu całości.",
    },
    {
      label: "Terminy i wsparcie",
      title: "Od 5 do 20 dni roboczych i 30 dni opieki",
      text: "Wizytówka lub landing page powstają zwykle w 5 do 10 dni roboczych, a strona firmowa lub sklep w 10 do 20 dni roboczych od akceptacji projektu. Po 30 dniach wsparcia w cenie dalsza opieka jest opcjonalna: od 100\u00A0zł miesięcznie lub rozliczana jednorazowo.",
    },
  ] as PricingDetail[],

  // --- Przebieg współpracy (interaktywna oś czasu) --------------------------
  processSteps: [
    {
      shortTitle: "Rozmowa",
      title: "Rozmowa i poznanie potrzeb",
      duration: "Dzień 1",
      desc: "Ustalamy cel nowej strony, grupę odbiorców, najważniejsze podstrony oraz materiały, którymi już dysponujesz.",
      deliverable: "Efekt: spisany zakres funkcji i struktura strony",
    },
    {
      shortTitle: "Wycena",
      title: "Dokładna wycena i harmonogram",
      duration: "1 do 2 dni",
      desc: "Po poznaniu zakresu potwierdzam ostateczną kwotę, wysokość zaliczki (od 30 do 50%) oraz konkretny termin oddania projektu.",
      deliverable: "Efekt: wiążąca wycena bez ukrytych dopłat",
    },
    {
      shortTitle: "Projekt",
      title: "Projekt graficzny do akceptacji",
      duration: "2 do 4 dni",
      desc: "Przygotowuję układ kluczowych sekcji i widoku na telefon, abyś zobaczył kierunek wizualny przed rozpoczęciem kodowania.",
      deliverable: "Efekt: makieta wizualna gotowa do Twoich uwag",
    },
    {
      shortTitle: "Kodowanie",
      title: "Kodowanie i wdrożenie funkcji",
      duration: "3 do 10 dni",
      desc: "Buduję właściwą stronę, podpinam formularze, panel CMS lub płatności, dbając o szybkość ładowania oraz 2 tury poprawek.",
      deliverable: "Efekt: działająca strona pod linkiem testowym",
    },
    {
      shortTitle: "Publikacja",
      title: "Testy i uruchomienie na domenie",
      duration: "1 do 2 dni",
      desc: "Weryfikuję poprawność na telefonach i komputerach, konfiguruję podstawowe SEO oraz certyfikat SSL na Twoim hostingu.",
      deliverable: "Efekt: opublikowana strona i przekazanie praw do kodu",
    },
    {
      shortTitle: "Wsparcie",
      title: "Opieka techniczna po starcie",
      duration: "30 dni w cenie",
      desc: "Przez pierwszy miesiąc po wdrożeniu pomagam przy drobnych aktualizacjach, pytaniach o obsługę i utrzymaniu strony.",
      deliverable: "Efekt: miesiąc bezpłatnego wsparcia technicznego",
    },
  ] as ProcessStep[],

  process: [
    "Rozmowa o potrzebach: ustalamy cel strony, grupę odbiorców i zakres funkcji",
    "Wycena i harmonogram: potwierdzamy dokładną kwotę, zaliczkę i terminy etapów",
    "Projekt graficzny: przygotowuję makietę i wygląd strony do Twojej akceptacji",
    "Realizacja: koduję stronę, wdrażam formularze i konfiguruję widoki mobilne",
    "Testy i publikacja: uruchamiamy gotową stronę pod Twoją domeną i hostingiem",
    "Wsparcie po starcie: przez 30 dni pomagam przy drobnych zmianach i obsłudze",
  ],

  // --- Projekty (strony internetowe) -----------------------------------------
  projects: [
    {
      shortName: "Kolejka Rudy",
      title: "Zabytkowa Stacja Kolei Wąskotorowej w Rudach",
      desc: "Oficjalna strona internetowa zabytkowej stacji kolejki wąskotorowej w Rudach z przejrzystym rozkładem jazdy, aktualnościami, galerią zdjęć i najważniejszymi informacjami dla odwiedzających.",
      tags: ["WordPress", "Elementor", "Strona firmowa", "RWD"],
      status: "Wdrożenie komercyjne",
      url: "https://kolejkarudy.pl/",
      image: {
        src: "/projekty/kolejkarudy.png",
        alt: "Strona główna Zabytkowej Stacji Kolei Wąskotorowej w Rudach z sekcją powitalną i aktualnościami",
        caption: "Kolejka Rudy: strona główna i aktualności",
        label: "Strona główna",
      },
    },
    {
      shortName: "Stal i Honor",
      title: "Stal i Honor: kuźnia artystyczna",
      desc: "Projekt koncepcyjny strony i sklepu online dla kuźni artystycznej (niezrealizowany komercyjnie). Planowane funkcje obejmują katalog ręcznie kutych realizacji, galerię, ofertę lekcji kowalstwa, renowacje oraz formularz wyceny.",
      tags: ["Next.js", "TypeScript", "E-commerce", "RWD"],
      status: "Projekt koncepcyjny",
      images: [
        {
          src: "/projekty/kuznia-1.png",
          alt: "Stal i Honor: ekran główny kuźni artystycznej z hasłem Ogień. Stal. Honor.",
          caption: "Stal i Honor: sekcja główna",
          label: "Sekcja główna",
        },
        {
          src: "/projekty/kuznia-2.png",
          alt: "Stal i Honor: sekcja Centrum kuźni z kartami ścieżek pracowni",
          caption: "Stal i Honor: nawigacja pracowni",
          label: "Nawigacja",
        },
        {
          src: "/projekty/kuznia-3.png",
          alt: "Stal i Honor: katalog wybranych realizacji kowalskich",
          caption: "Stal i Honor: katalog realizacji",
          label: "Realizacje",
        },
        {
          src: "/projekty/kuznia-4.png",
          alt: "Stal i Honor: sklep online z ręcznie kutym rękodziełem gotowym do wysyłki",
          caption: "Stal i Honor: sklep z wyrobami gotowymi",
          label: "Sklep online",
        },
      ],
    },
    {
      shortName: "Sielsko-Zielsko",
      title: "Sielsko-Zielsko: kwiaciarnia i rękodzieło",
      desc: "Projekt koncepcyjny strony internetowej dla wiejskiej kwiaciarni i pracowni rękodzieła (niezrealizowany komercyjnie). Planowane funkcje obejmują prezentację bukietów i warsztatów, filtrowaną galerię zdjęć, sekcję sklepu handmade z drewnianymi dekoracjami oraz formularz kontaktowy.",
      tags: ["React", "TypeScript", "Sklep Handmade", "RWD"],
      status: "Projekt koncepcyjny",
      images: [
        {
          src: "/projekty/kwiaciarnia-1.jpg",
          alt: "Sielsko-Zielsko: strona główna kwiaciarni z godzinami otwarcia i adresem",
          caption: "Sielsko-Zielsko: strona główna",
          label: "Strona główna",
        },
        {
          src: "/projekty/kwiaciarnia-2.jpg",
          alt: "Sielsko-Zielsko: filtrowana galeria zdjęć bukietów, wnętrza i warsztatów",
          caption: "Sielsko-Zielsko: filtrowana galeria zdjęć",
          label: "Galeria zdjęć",
        },
        {
          src: "/projekty/kwiaciarnia-3.jpg",
          alt: "Sielsko-Zielsko: sklep handmade z drewnianymi dekoracjami i świecznikami",
          caption: "Sielsko-Zielsko: sklep handmade",
          label: "Sklep handmade",
        },
        {
          src: "/projekty/kwiaciarnia-4.jpg",
          alt: "Sielsko-Zielsko: podstrona kontaktowa z danymi firmy i formularzem",
          caption: "Sielsko-Zielsko: sekcja kontaktowa i formularz",
          label: "Kontakt",
        },
      ],
    },
  ] as Project[],

  // --- Dodatkowe projekty ----------------------------------------------------
  extraProjects: [
    {
      title: "USOS+: aplikacja desktopowa na studia",
      desc: "Własna aplikacja desktopowa stworzona w Electronie: plan zajęć, notatki z obsługą LaTeX oraz lista sprawdzianów i zadań. Zapisuje dane na Dysku Google, dzięki czemu nie wymaga osobnego serwera, a notatki można przeglądać również na innych urządzeniach (np. w aplikacji Dysk Google na telefonie).",
      note: "Projekt prywatny na własny użytek. Aplikacja nie jest obecnie udostępniana publicznie.",
      tags: ["Electron", "Dysk Google", "LaTeX", "Desktop"],
      images: [
        {
          src: "/projekty/usos-1.jpg",
          alt: "USOS+: ekran główny aplikacji z harmonogramem dnia i synchronizacją Dysku Google",
          caption: "USOS+: panel główny (Dziś)",
          label: "Panel główny",
        },
        {
          src: "/projekty/usos-2.jpg",
          alt: "USOS+: tygodniowy plan zajęć z kolorowymi blokami przedmiotów",
          caption: "USOS+: tygodniowy plan zajęć",
          label: "Plan zajęć",
        },
        {
          src: "/projekty/usos-3.jpg",
          alt: "USOS+: edytor notatek z wykładów z renderowaniem wzorów LaTeX",
          caption: "USOS+: notatki z obsługą LaTeX",
          label: "Notatki LaTeX",
        },
        {
          src: "/projekty/usos-4.jpg",
          alt: "USOS+: widok sprawdzianów, kolokwiów i zadań domowych z priorytetami",
          caption: "USOS+: sprawdziany i zadania",
          label: "Zadania",
        },
      ],
    },
    {
      title: "Castle AFK: gra na platformie Roblox",
      desc: "Gra na platformie Roblox stworzona w 3-osobowym zespole: rozbudowa zamku, rekrutacja bohaterów oraz obrona królestwa przed falami przeciwników.",
      tags: ["Roblox", "Luau", "Gra 3D", "Zespół 3 os."],
      url: "https://www.roblox.com/games/114272721778552/Castle-AFK",
      image: {
        src: "/projekty/castle-afk.jpg",
        alt: "Castle AFK: grafika promocyjna gry tower defense na platformie Roblox",
        caption: "Castle AFK: gra na platformie Roblox",
      },
    },
    {
      title: "Kanał YouTube: Rege (@regedogo)",
      desc: "Autorski kanał na YouTube (@regedogo) z ponad 3,7 tys. subskrybentów i ponad 130 filmami (stan na grudzień 2026): materiały gamingowe, montaż wideo oraz własna twórczość internetowa.",
      tags: ["YouTube", "Montaż wideo", "Twórczość"],
      url: "https://www.youtube.com/@regedogo",
      image: {
        src: "/projekty/youtube-regedogo.png",
        alt: "Kanał YouTube Rege (@regedogo): widok strony głównej kanału",
        caption: "Kanał YouTube: Rege (@regedogo)",
      },
    },
  ] as Project[],

  // --- Opinie klientów -------------------------------------------------------
  // Gdy uzupełnisz dane osoby (za jej zgodą), możesz dodać pola `role` (stanowisko) i `date` (np. "grudzień 2026").
  testimonials: [
    {
      quote:
        "Rzetelne podejście do projektu od pierwszego kontaktu aż po wdrożenie strony na serwer. Całość zrealizowana zgodnie z ustaleniami. Z czystym sumieniem polecam każdemu, kto szuka sprawdzonego wykonawcy.",
      author: "Zabytkowa Stacja Kolei Wąskotorowej w Rudach",
    },
  ] as Testimonial[],
};
