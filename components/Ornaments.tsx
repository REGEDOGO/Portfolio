// Prosty znak geometryczny monogramu oraz zachowane eksporty pomocnicze.

export function BrandMark({
  letter,
  className,
}: {
  letter: string;
  className?: string;
}) {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      className={className ? `brand-mark ${className}` : "brand-mark"}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="28"
        height="28"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <text
        x="15"
        y="15.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontSize="11.5"
        fontWeight="600"
      >
        {letter}
      </text>
    </svg>
  );
}

export function MiniCrest({ letter }: { letter: string }) {
  return <BrandMark letter={letter} />;
}

export function Flourish({ className }: { className?: string }) {
  return <hr className={className} aria-hidden="true" />;
}

export function CornerOrnament({ className }: { className?: string }) {
  void className;
  return null;
}

export function OrnateCorners() {
  return null;
}
