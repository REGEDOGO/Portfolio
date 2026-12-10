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

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  glyph: string;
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
  // --- Twoje dane ------------------------------------------------------------
  owner: {
    firstName: "Szymon",
    lastName: "Gilner",
    initials: "SG", // inicjały do herbu, monogramu i awatara
    description:
      "Jestem studentem i freelancerem — ukończyłem technikum na kierunku programista, a aktualnie studiuję matematykę na Politechnice Śląskiej. Liczy się dla mnie tworzenie dobrych stron w dobrej cenie.",
    photo: "/zdjecie.jpg" as string | null, // ścieżka do zdjęcia w folderze public/
    email: "szymon.gilner.kontakt@gmail.com",
    phone: "+48 787 682 251",
  },

  hero: {
    motto: "Precyzyjnie. Solidnie. Po szlachecku.",
    tagline:
      "Projektuję i buduję strony internetowe, w których elegancja spotyka się z technologią — szyte na miarę, jak najlepszy kontusz.",
  },

  // --- Oferta: tabela cen ----------------------------------------------------
  // Ceny orientacyjne — dostosuj do siebie.
  offers: [
    {
      name: "Strona wizytówka",
      plainName: "Prosta strona o Tobie lub firmie",
      scope:
        "1–3 podstrony, indywidualny projekt graficzny, formularz kontaktowy, wersja mobilna, podstawowe SEO",
      plainScope:
        "Krótka, estetyczna strona z informacją czym się zajmujesz i jak się z Tobą skontaktować. Dobrze wygląda na telefonie i łatwiej ją znaleźć w Google.",
      price: "od 300 zł",
    },
    {
      name: "Landing page",
      plainName: "Strona pod jedną ofertę lub reklamę",
      scope:
        "Strona docelowa pod kampanię, sekcje sprzedażowe, subtelne animacje, integracja z analityką",
      plainScope:
        "Jedna konkretna strona nastawiona na sprzedaż wybranej usługi lub produktu — z płynnymi animacjami i podglądem, ile osób ją odwiedza.",
      price: "od 500 zł",
    },
    {
      name: "Strona firmowa",
      plainName: "Rozbudowana strona dla firmy",
      scope:
        "Do 8 podstron, system zarządzania treścią (CMS), blog, galeria, pełna optymalizacja SEO",
      plainScope:
        "Pełna strona z kilkoma zakładkami, galerią zdjęć i blogiem. Dostajesz prosty panel, w którym sam zmienisz tekst lub dodasz zdjęcie bez znajomości kodu — a strona jest dobrze przygotowana pod Google.",
      price: "od 1 000 zł",
      featured: true,
    },
    {
      name: "Sklep internetowy",
      plainName: "Sklep do sprzedaży w internecie",
      scope:
        "Katalog produktów, koszyk, płatności online, panel klienta, integracje kurierskie",
      plainScope:
        "Gotowy sklep, w którym klienci wybierają produkty, płacą online (np. BLIK-iem lub kartą), a Ty wygodnie nadajesz paczki kurierem albo do paczkomatu.",
      price: "od 2 000 zł",
    },
    {
      name: "Rozwiązania indywidualne",
      plainName: "Coś nietypowego na zamówienie",
      scope:
        "Portale, systemy rezerwacji, aplikacje webowe na zamówienie — wycena po analizie potrzeb",
      plainScope:
        "Jeśli potrzebujesz np. kalendarza rezerwacji wizyt, własnego kalkulatora albo nietypowego narzędzia dla klientów — opowiedz o pomyśle, a wycenię go indywidualnie.",
      price: "indywidualna",
    },
  ] as Offer[],

  // --- Szczegóły wyceny (VAT, koszty, warunki współpracy, terminy i opieka) ---
  pricingDetails: [
    {
      label: "Rozliczenie i VAT",
      title: "Bez podatku VAT",
      text: "Ceny w tabeli to kwoty wyjściowe („od”) — dokładną wycenę przygotowuję po ustaleniu zakresu. Nie jestem płatnikiem VAT, więc do uzgodnionej kwoty nie doliczam podatku (umowa o dzieło lub działalność nierejestrowana).",
    },
    {
      label: "Co jest w cenie",
      title: "Jasny podział kosztów",
      text: "W cenie zawarty jest projekt, kodowanie, wdrożenie oraz 30 dni wsparcia technicznego po starcie. Domena, hosting oraz ewentualne płatne integracje lub licencje zewnętrzne są opłacane osobno przez klienta — pomagam w ich wyborze i konfiguracji.",
    },
    {
      label: "Warunki współpracy",
      title: "Zaliczka, poprawki i prawa",
      text: "Współpracę rozpoczynamy po wpłacie zaliczki 30–50% ustalonej wyceny. W cenie masz 2 tury poprawek, a pełne prawa do kodu i plików strony przechodzą na Ciebie po opłaceniu całości.",
    },
    {
      label: "Terminy i opieka",
      title: "5–20 dni roboczych · 30 dni wsparcia",
      text: "Wizytówka lub landing page powstają zwykle w 5–10 dni roboczych, a strona firmowa lub sklep w 10–20 dni roboczych od akceptacji projektu. Po 30 dniach darmowego wsparcia dalsza opieka jest opcjonalna — od 50 zł / mies. lub rozliczana jednorazowo.",
    },
  ] as PricingDetail[],

  // --- Przebieg współpracy: lista punktowa -----------------------------------
  process: [
    "Konsultacje — poznanie potrzeb, celów i wizji projektu",
    "Wycena i harmonogram — ustalamy zakres prac, terminy i budżet",
    "Projekt graficzny — koncepcja wizualna przedstawiona do akceptacji",
    "Realizacja — kodowanie, animacje i integracje",
    "Testy i wdrożenie — publikacja strony na Twojej domenie",
    "Opieka po starcie — wsparcie, aktualizacje i dalszy rozwój",
  ],

  // --- Projekty (strony internetowe) -----------------------------------------
  projects: [
    {
      glyph: "I",
      title: "Zabytkowa Stacja Kolei Wąskotorowej w Rudach",
      desc: "Oficjalna strona internetowa zabytkowej stacji kolejki wąskotorowej w Rudach — przejrzysty rozkład jazdy, aktualności, galeria oraz informacje dla odwiedzających.",
      tags: ["WordPress", "Elementor", "Strona firmowa", "RWD"],
      url: "https://kolejkarudy.pl/",
      image: {
        src: "/projekty/kolejkarudy.png",
        alt: "Strona główna Zabytkowej Stacji Kolei Wąskotorowej w Rudach z sekcją powitalną i aktualnościami",
        caption: "Kolejka Rudy — strona główna i aktualności",
      },
    },
    {
      glyph: "II",
      title: "Stal i Honor — Kuźnia Artystyczna",
      desc: "Projekt koncepcyjny strony i sklepu online dla kuźni artystycznej (niezrealizowany komercyjnie) — planowane funkcje obejmują katalog ręcznie kutych realizacji, galerię, ofertę lekcji kowalstwa, renowacje oraz formularz wyceny.",
      tags: ["Next.js", "TypeScript", "E-commerce", "RWD"],
      status: "Projekt koncepcyjny",
      images: [
        {
          src: "/projekty/kuznia-1.png",
          alt: "Stal i Honor — ekran główny kuźni artystycznej z hasłem Ogień. Stal. Honor.",
          caption: "Stal i Honor — sekcja główna (Hero)",
        },
        {
          src: "/projekty/kuznia-2.png",
          alt: "Stal i Honor — sekcja Centrum kuźni z kartami ścieżek pracowni",
          caption: "Stal i Honor — Centrum kuźni i nawigacja",
        },
        {
          src: "/projekty/kuznia-3.png",
          alt: "Stal i Honor — katalog wybranych realizacji kowalskich",
          caption: "Stal i Honor — katalog realizacji",
        },
        {
          src: "/projekty/kuznia-4.png",
          alt: "Stal i Honor — sklep online z ręcznie kutym rękodziełem gotowym do wysyłki",
          caption: "Stal i Honor — sklep online z wyrobami gotowymi",
        },
      ],
    },
    {
      glyph: "III",
      title: "Sielsko-Zielsko — Kwiaciarnia i Rękodzieło",
      desc: "Projekt koncepcyjny strony internetowej dla wiejskiej kwiaciarni i pracowni rękodzieła (niezrealizowany komercyjnie) — planowane funkcje obejmują prezentację bukietów i warsztatów, filtrowaną galerię zdjęć, sekcję sklepu handmade z drewnianymi dekoracjami oraz formularz kontaktowy.",
      tags: ["React", "TypeScript", "Sklep Handmade", "RWD"],
      status: "Projekt koncepcyjny",
      images: [
        {
          src: "/projekty/kwiaciarnia-1.jpg",
          alt: "Sielsko-Zielsko — strona główna kwiaciarni z godzinami otwarcia i adresem",
          caption: "Sielsko-Zielsko — strona główna",
        },
        {
          src: "/projekty/kwiaciarnia-2.jpg",
          alt: "Sielsko-Zielsko — filtrowana galeria zdjęć bukietów, wnętrza i warsztatów",
          caption: "Sielsko-Zielsko — filtrowana galeria zdjęć",
        },
        {
          src: "/projekty/kwiaciarnia-3.jpg",
          alt: "Sielsko-Zielsko — sklep handmade z drewnianymi dekoracjami i świecznikami",
          caption: "Sielsko-Zielsko — sklep Handmade",
        },
        {
          src: "/projekty/kwiaciarnia-4.jpg",
          alt: "Sielsko-Zielsko — podstrona kontaktowa z danymi firmy i formularzem",
          caption: "Sielsko-Zielsko — sekcja kontaktowa i formularz",
        },
      ],
    },
  ] as Project[],

  // --- Dodatkowe projekty ----------------------------------------------------
  extraProjects: [
    {
      glyph: "I",
      title: "Castle AFK — gra na Roblox",
      desc: "Gra na platformie Roblox stworzona w 3-osobowym zespole — rozbudowa zamku, rekrutacja bohaterów oraz obrona królestwa przed falami przeciwników.",
      tags: ["Roblox", "Luau", "Gra 3D", "Zespół 3 os."],
      url: "https://www.roblox.com/games/114272721778552/Castle-AFK",
      image: {
        src: "/projekty/castle-afk.jpg",
        alt: "Castle AFK — grafika promocyjna gry tower defense na platformie Roblox",
        caption: "Castle AFK — gra na platformie Roblox",
      },
    },
    {
      glyph: "II",
      title: "Kanał YouTube — Rege",
      desc: "Mój autorski kanał na YouTube (@regedogo) z ponad 3,7 tys. subskrybentów i ponad 130 filmami (stan na grudzień 2026) — materiały gamingowe, montaż wideo oraz własna twórczość internetowa.",
      tags: ["YouTube", "Montaż wideo", "Twórczość"],
      url: "https://www.youtube.com/@regedogo",
      image: {
        src: "/projekty/youtube-regedogo.png",
        alt: "Kanał YouTube Rege (@regedogo) — widok strony głównej kanału",
        caption: "Kanał YouTube — Rege (@regedogo)",
      },
    },
    {
      glyph: "III",
      title: "USOS+ — własna aplikacja studencka",
      desc: "Własna aplikacja desktopowa stworzona w Electronie — plan zajęć, notatki z obsługą LaTeX oraz sprawdziany i zadania. Zapisuje dane na Dysku Google, dzięki czemu nie wymaga osobnego serwera, a zapisane notatki i pliki można przeglądać również na innych urządzeniach (np. w aplikacji Dysk Google na telefonie).",
      note: "Projekt prywatny na własny użytek — aplikacja nie jest obecnie udostępniana publicznie.",
      tags: ["Electron", "Dysk Google", "LaTeX", "Desktop"],
      images: [
        {
          src: "/projekty/usos-1.jpg",
          alt: "USOS+ — ekran główny aplikacji z harmonogramem dnia i synchronizacją Dysku Google",
          caption: "USOS+ — panel główny (Dziś)",
        },
        {
          src: "/projekty/usos-2.jpg",
          alt: "USOS+ — tygodniowy plan zajęć z kolorowymi blokami przedmiotów",
          caption: "USOS+ — tygodniowy plan zajęć",
        },
        {
          src: "/projekty/usos-3.jpg",
          alt: "USOS+ — edytor notatek z wykładów z renderowaniem wzorów LaTeX",
          caption: "USOS+ — notatki z obsługą LaTeX",
        },
        {
          src: "/projekty/usos-4.jpg",
          alt: "USOS+ — widok sprawdzianów, kolokwiów i zadań domowych z priorytetami",
          caption: "USOS+ — sprawdziany i zadania",
        },
      ],
    },
  ] as Project[],

  // --- Opinie klientów -------------------------------------------------------
  // Gdy uzupełnisz dane osoby (za jej zgodą), możesz dodać pola `role` (stanowisko) i `date` (np. "grudzień 2026").
  testimonials: [
    {
      quote: "Rzetelne podejście do projektu od pierwszego kontaktu aż po wdrożenie strony na serwer. Całość zrealizowana zgodnie z ustaleniami. Z czystym sumieniem polecam każdemu, kto szuka sprawdzonego wykonawcy.",
      author: "Zabytkowa Stacja Kolei Wąskotorowej w Rudach",
    },
  ] as Testimonial[],
};
