export function SectionMeta({
  index,
  label,
  light = false,
}: {
  index: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div className={`section-meta ${light ? "section-meta--light" : ""}`}>
      <span className="section-meta__index">{index}</span>
      <span className="section-meta__rule" aria-hidden="true" />
      <span className="section-meta__label">{label}</span>
    </div>
  );
}
