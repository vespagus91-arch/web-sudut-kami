import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, INSTAGRAM_CONTENT } from '../data/site-content';
import { Reveal } from './Reveal';

export function InstagramSection() {
  return (
    <section
      className="section instagram-section"
      aria-labelledby="instagram-title"
    >
      <div className="container">
        <Reveal>
          <div className="instagram-card">
            <div className="instagram-card__copy">
              <span className="instagram-card__eyebrow">
                <Instagram size={15} strokeWidth={2} aria-hidden="true" />
                <span>{INSTAGRAM_CONTENT.eyebrow}</span>
              </span>
              <h2 id="instagram-title" className="instagram-card__title">
                {INSTAGRAM_CONTENT.heading}
              </h2>
              <p className="instagram-card__desc">
                {INSTAGRAM_CONTENT.description}
              </p>
            </div>

            <a
              href={BRAND.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <Instagram size={18} strokeWidth={2} aria-hidden="true" />
              <span>{INSTAGRAM_CONTENT.ctaLabel}</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
