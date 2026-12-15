// Czysty, lewostronny nagłówek sekcji bez nadtytułów i ozdobników.
export default function SectionHeading({
  title,
  lead,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "shead shead--compact" : "shead"}>
      <h2 className={compact ? "h2 h2--compact" : "h2"}>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}
