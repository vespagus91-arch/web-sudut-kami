import { ArrowDownRight, ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HERO_CONTENT } from '../data/site-content';
import { EditorialMedia } from './EditorialMedia';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="beranda" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, ease: EASE_OUT }}
        >
          <span className="hero__eyebrow">{HERO_CONTENT.eyebrow}</span>

          <h1 id="hero-title" className="hero__title">
            {HERO_CONTENT.headlineStart}{' '}
            <span className="hero__title-accent">{HERO_CONTENT.headlineAccent}</span>
          </h1>

          <p className="hero__lead">{HERO_CONTENT.description}</p>

          <div className="hero__actions">
            <a href={HERO_CONTENT.primaryCta.href} className="btn btn--primary">
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowDownRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <MapPin size={18} strokeWidth={2} aria-hidden="true" />
              <span>{HERO_CONTENT.secondaryCta.label}</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <MapPin size={16} strokeWidth={2} aria-hidden="true" />
              <span>{BRAND.location.area}</span>
            </span>

            <a
              href={BRAND.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__meta-link"
            >
              <Instagram size={16} strokeWidth={2} aria-hidden="true" />
              <span>{BRAND.links.instagramHandle}</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.64, delay: 0.1, ease: EASE_OUT }}
        >
          <EditorialMedia
            asset={HERO_CONTENT.media}
            className="hero__frame"
            radius="xl"
            priority
          />

          <a
            href={BRAND.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__pin-card"
            aria-label={`Buka lokasi ${BRAND.location.pinName} di Google Maps`}
          >
            <div className="hero__pin-left">
              <span className="hero__pin-icon" aria-hidden="true">
                <MapPin size={18} strokeWidth={2} />
              </span>
              <div>
                <p className="hero__pin-title">{BRAND.location.pinName}</p>
                <p className="hero__pin-sub">{BRAND.location.area}</p>
              </div>
            </div>
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
