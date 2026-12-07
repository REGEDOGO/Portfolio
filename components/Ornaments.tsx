// Ornamenty w stylu szlacheckim — czysty SVG, bez interakcji.

export function Flourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 48" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        {/* linie boczne */}
        <path d="M10 24 H148" />
        <path d="M272 24 H410" />
        {/* romby na końcach */}
        <path d="M10 19 L15 24 L10 29 L5 24 Z" />
        <path d="M410 19 L415 24 L410 29 L405 24 Z" />
        {/* zawijasy lewe */}
        <path d="M148 24 C166 8 186 6 200 15" />
        <path d="M148 24 C158 35 174 39 190 33" />
        {/* zawijasy prawe */}
        <path d="M272 24 C254 8 234 6 220 15" />
        <path d="M272 24 C262 35 246 39 230 33" />
        {/* centralny romb */}
        <path d="M210 13 L225 24 L210 35 L195 24 Z" />
        <circle cx="210" cy="24" r="2.4" fill="currentColor" stroke="none" />
        {/* listki przy centrum */}
        <path d="M186 38 C192 44 200 45 205 41" />
        <path d="M234 38 C228 44 220 45 215 41" />
      </g>
    </svg>
  );
}

export function CornerOrnament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M2 22 V10 C2 5 5 2 10 2 H22" />
        <path d="M7 30 V14 C7 9 9 7 14 7 H30" />
        <path d="M13 41 C21 41 27 35 27 27" />
        <path d="M41 13 C41 21 35 27 27 27" />
        <circle cx="27" cy="27" r="1.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function OrnateCorners() {
  return (
    <>
      <CornerOrnament className="corner tl" />
      <CornerOrnament className="corner tr" />
      <CornerOrnament className="corner br" />
      <CornerOrnament className="corner bl" />
    </>
  );
}

export function MiniCrest({ letter }: { letter: string }) {
  return (
    <svg
      width="30"
      height="34"
      viewBox="0 0 30 34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 1 L28 5 V16 C28 25 21.5 30.5 15 33 C8.5 30.5 2 25 2 16 V5 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="rgba(30,55,130,.28)"
      />
      <path
        d="M15 5.4 L23.6 8.2 V16 C23.6 22.4 19 26.6 15 28.8 C11 26.6 6.4 22.4 6.4 16 V8.2 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.6"
      />
      <text
        x="15"
        y="19.5"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="12"
        fill="currentColor"
        style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
      >
        {letter}
      </text>
    </svg>
  );
}
