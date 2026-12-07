export default function SectionHeading({ eyebrow, title, description, dark = false, titleId }) {
  return (
    <div className={`section-heading${dark ? " section-heading-dark" : ""}`} data-reveal>
      <div><p className="eyebrow">{eyebrow}</p><h2 id={titleId}>{title}</h2></div>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}
