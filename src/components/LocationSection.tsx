import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
} from 'lucide-react';
import { BRAND, LOCATION_CONTENT } from '../data/site-content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.links.googleMaps);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.open(BRAND.links.googleMaps, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="lokasi" className="section" aria-labelledby="location-title">
      <div className="container">
        <Reveal>
          <div className="location-panel">
            <div className="location-info">
              <SectionHeading
                titleId="location-title"
                eyebrow={LOCATION_CONTENT.eyebrow}
                title={LOCATION_CONTENT.heading}
                description={LOCATION_CONTENT.description}
              />

              <div className="location-details">
                <div className="location-row">
                  <span className="location-row__icon" aria-hidden="true">
                    <MapPin size={18} strokeWidth={2} />
                  </span>
                  <div>
                    <p className="location-row__label">Kawasan Terverifikasi</p>
                    <p className="location-row__value">
                      {BRAND.location.pinName} — {BRAND.location.area}
                    </p>
                  </div>
                </div>

                <div className="location-row">
                  <span className="location-row__icon" aria-hidden="true">
                    <Navigation size={18} strokeWidth={2} />
                  </span>
                  <div>
                    <p className="location-row__label">Titik Pin Resmi</p>
                    <p className="location-row__value">
                      {BRAND.location.addressNote}
                    </p>
                  </div>
                </div>

                <div className="location-row">
                  <span className="location-row__icon" aria-hidden="true">
                    <Clock size={18} strokeWidth={2} />
                  </span>
                  <div>
                    <p className="location-row__label">Jam Operasional</p>
                    <p className="location-row__value">
                      {BRAND.location.hoursNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="location-actions">
                <a
                  href={BRAND.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <MapPin size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{LOCATION_CONTENT.primaryCta}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleCopyLink}
                >
                  {copied ? (
                    <Check size={18} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={18} strokeWidth={2} aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? LOCATION_CONTENT.copiedFeedback
                      : LOCATION_CONTENT.copyCta}
                  </span>
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? LOCATION_CONTENT.copiedFeedback : ''}
              </span>
            </div>

            <div className="location-map-card">
              <iframe
                title={`Peta Google Maps lokasi ${BRAND.location.pinName} di ${BRAND.location.area}`}
                src={BRAND.location.embedUrl}
                className="location-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
