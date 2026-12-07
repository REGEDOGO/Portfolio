// ============================================================================
//  KONFIGURACJA STRONY — wszystkie treści uzupełnisz w tym jednym pliku.
//  Zmień dane poniżej, a strona zaktualizuje się automatycznie.
// ============================================================================

export type Offer = {
  name: string;
  scope: string;
  price: string;
  featured?: boolean;
};

export type Project = {
  glyph: string;
  title: string;
  desc: string;
  note?: string;
  tags: string[];
  url?: string;
  status?: string;
  image?: string;
  images?: string[];
};

export const site = {
  // --- Twoje dane ------------------------------------------------------------
  owner: {
    firstName: "Szymon",
    lastName: "Gilner",
    initials: "SG", // inicjały do herbu, monogramu i awatara
    description:
      "Jestem 21-letnim studentem i freelancerem — ukończyłem technikum na kierunku programista, a aktualnie studiuję matematykę na Politechnice Śląskiej. Liczy się dla mnie tworzenie dobrych stron w dobrej cenie.",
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
      scope:
        "1–3 podstrony, indywidualny projekt graficzny, formularz kontaktowy, wersja mobilna, podstawowe SEO",
      price: "od 400 zł",
    },
    {
      name: "Landing page",
      scope:
        "Strona docelowa pod kampanię, sekcje sprzedażowe, subtelne animacje, integracja z analityką",
      price: "od 600 zł",
    },
    {
      name: "Strona firmowa",
      scope:
        "Do 8 podstron, system zarządzania treścią (CMS), blog, galeria, pełna optymalizacja SEO",
      price: "od 1 200 zł",
      featured: true,
    },
    {
      name: "Sklep internetowy",
      scope:
        "Katalog produktów, koszyk, płatności online, panel klienta, integracje kurierskie",
      price: "od 2 000 zł",
    },
    {
      name: "Rozwiązania indywidualne",
      scope:
        "Portale, systemy rezerwacji, aplikacje webowe na zamówienie — wycena po analizie potrzeb",
      price: "indywidualna",
    },
  ] as Offer[],

  // --- Przebieg współpracy: lista punktowa -----------------------------------
  // Sam uzupełnisz treść — poniżej przykładowy szkielet kroków.
  process: [
    "Konsultacje — poznanie potrzeb, celów i wizji projektu",
    "Wycena i harmonogram — ustalamy zakres prac, terminy i budżet",
    "Projekt graficzny — koncepcja wizualna przedstawiona do akceptacji",
    "Realizacja — kodowanie, animacje i integracje",
    "Testy i wdrożenie — publikacja strony na Twojej domenie",
    "Opieka po starcie — wsparcie, aktualizacje i dalszy rozwój",
  ],

  // --- Projekty (strony internetowe) -----------------------------------------
  // Zastąp własnymi realizacjami; „glyph" to znak widoczny, gdy projekt nie ma zdjęcia.
  projects: [
    {
      glyph: "I",
      title: "Zabytkowa Stacja Kolei Wąskotorowej w Rudach",
      desc: "Oficjalna strona internetowa zabytkowej stacji kolejki wąskotorowej w Rudach — przejrzysty rozkład jazdy, aktualności, galeria oraz integracja z systemem sprzedaży biletów online.",
      tags: ["WordPress", "Elementor", "Strona firmowa", "RWD"],
      url: "https://kolejkarudy.pl/",
      image: "/projekty/kolejkarudy.png",
    },
    {
      glyph: "II",
      title: "Stal i Honor — Kuźnia Artystyczna",
      desc: "Rozbudowana strona i sklep online dla kuźni artystycznej — katalog ręcznie kutych realizacji, galeria, oferta lekcji kowalstwa, renowacje oraz system wyceny.",
      tags: ["Next.js", "TypeScript", "E-commerce", "RWD"],
      status: "W trakcie",
      images: [
        "/projekty/kuznia-1.png",
        "/projekty/kuznia-2.png",
        "/projekty/kuznia-3.png",
        "/projekty/kuznia-4.png",
      ],
    },
    {
      glyph: "III",
      title: "Sielsko-Zielsko — Kwiaciarnia i Rękodzieło",
      desc: "Klimatyczna strona internetowa dla wiejskiej kwiaciarni i pracowni rękodzieła — prezentacja bukietów i warsztatów, filtrowana galeria zdjęć, sklep handmade z drewnianymi dekoracjami oraz formularz kontaktowy.",
      tags: ["React", "TypeScript", "Sklep Handmade", "RWD"],
      status: "W trakcie",
      images: [
        "/projekty/kwiaciarnia-1.jpg",
        "/projekty/kwiaciarnia-2.jpg",
        "/projekty/kwiaciarnia-3.jpg",
        "/projekty/kwiaciarnia-4.jpg",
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
      image: "/projekty/castle-afk.jpg",
    },
    {
      glyph: "II",
      title: "Kanał YouTube — Rege",
      desc: "Mój autorski kanał na YouTube (@regedogo) z ponad 3,7 tys. subskrybentów i ponad 130 filmami — materiały gamingowe, montaż wideo oraz własna twórczość internetowa.",
      tags: ["YouTube", "Montaż wideo", "Twórczość"],
      url: "https://www.youtube.com/@regedogo",
      image: "/projekty/youtube-regedogo.png",
    },
    {
      glyph: "III",
      title: "USOS+ — własna aplikacja studencka",
      desc: "Własna aplikacja desktopowa stworzona w Electronie — plan zajęć, notatki z obsługą LaTeX oraz sprawdziany i zadania. Łączy się z Dyskiem Google, dzięki czemu pliki nie wymagają oddzielnego serwera i mogą łatwo być przekazywane między urządzeniami (wliczając telefon).",
      note: "Dla wszystkich studentów: Jak na razie nie planuję udostępniać aplikacji dla innych.",
      tags: ["Electron", "Dysk Google", "LaTeX", "Desktop"],
      images: [
        "/projekty/usos-1.jpg",
        "/projekty/usos-2.jpg",
        "/projekty/usos-3.jpg",
        "/projekty/usos-4.jpg",
      ],
    },
  ] as Project[],
};
