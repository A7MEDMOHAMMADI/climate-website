type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

/**
 * A consistent heading block used at the top of page sections:
 * a small eyebrow label, a big display title, and an optional description.
 */
function SectionTitle({ eyebrow, title, description, align = "left" }: SectionTitleProps) {
  return (
    <div className={`section-title section-title--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}

export default SectionTitle;
