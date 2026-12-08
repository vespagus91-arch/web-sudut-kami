import { ABOUT_CONTENT } from '../data/site-content';
import { EditorialMedia } from './EditorialMedia';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="tentang" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal className="about-media-wrap">
          <div className="about-corner-accent" aria-hidden="true" />
          <EditorialMedia
            asset={ABOUT_CONTENT.media}
            className="about-frame"
            radius="xl"
          />
        </Reveal>

        <Reveal delay={0.1} className="about-copy">
          <SectionHeading
            titleId="about-title"
            eyebrow={ABOUT_CONTENT.eyebrow}
            title={ABOUT_CONTENT.heading}
          />

          <div className="about-paragraphs">
            {ABOUT_CONTENT.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <span className="about-draft-note">{ABOUT_CONTENT.noteTag}</span>

          <dl className="about-facts">
            {ABOUT_CONTENT.facts.map((fact) => (
              <div key={fact.label} className="about-fact">
                <dt className="about-fact__label">{fact.label}</dt>
                <dd className="about-fact__value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
