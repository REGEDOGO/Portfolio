import type { ReactNode } from "react";

// Kontener sekcji zawsze widoczny bez zależności od JavaScript (SSR-first).
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
