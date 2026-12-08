import { Coffee, Instagram, MapPin, Utensils } from 'lucide-react';
import { BRAND_PILLARS, type BrandPillar } from '../data/site-content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function PillarIcon({ icon }: { icon: BrandPillar['icon'] }) {
  switch (icon) {
    case 'coffee':
      return <Coffee size={20} strokeWidth={2} aria-hidden="true" />;
    case 'utensils':
      return <Utensils size={20} strokeWidth={2} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin size={20} strokeWidth={2} aria-hidden="true" />;
    case 'instagram':
      return <Instagram size={20} strokeWidth={2} aria-hidden="true" />;
  }
}

export function PillarsSection() {
  return (
    <section className="pillars-band" aria-labelledby="pillars-title">
      <div className="container">
        <Reveal>
          <div className="pillars-panel">
            <div className="pillars-panel__layout">
              <SectionHeading
                titleId="pillars-title"
                eyebrow={BRAND_PILLARS.eyebrow}
                title={BRAND_PILLARS.heading}
                tone="ink"
              />

              <div className="pillars-grid">
                {BRAND_PILLARS.items.map((pillar) => (
                  <article key={pillar.id} className="pillar-item">
                    <span className="pillar-item__icon">
                      <PillarIcon icon={pillar.icon} />
                    </span>
                    <h3 className="pillar-item__title">{pillar.title}</h3>
                    <p className="pillar-item__desc">{pillar.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
