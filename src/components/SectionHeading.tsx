interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'dark' | 'ink';
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  titleId,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading${tone === 'ink' ? ' section-heading--ink' : ''}`}>
      <span className="section-heading__eyebrow">{eyebrow}</span>
      <h2 id={titleId} className="section-heading__title">
        {title}
      </h2>
      {description ? <p className="section-heading__desc">{description}</p> : null}
    </div>
  );
}
