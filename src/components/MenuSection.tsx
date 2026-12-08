import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Instagram,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_SECTION_CONTENT,
  VERIFIED_MENU_ITEMS,
  type MenuCategoryId,
} from '../data/menu';
import { BRAND } from '../data/site-content';
import { EditorialMedia } from './EditorialMedia';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type FilterValue = 'semua' | MenuCategoryId;

export function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('semua');
  const trackRef = useRef<HTMLDivElement>(null);

  const hasVerifiedItems = VERIFIED_MENU_ITEMS.length > 0;

  const visibleCategories =
    activeFilter === 'semua'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const visibleItems =
    activeFilter === 'semua'
      ? VERIFIED_MENU_ITEMS
      : VERIFIED_MENU_ITEMS.filter((item) => item.category === activeFilter);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.max(260, track.clientWidth * 0.8),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <section id="menu" className="section" aria-labelledby="menu-title">
      <div className="container menu-layout">
        <Reveal className="menu-intro">
          <SectionHeading
            titleId="menu-title"
            eyebrow={MENU_SECTION_CONTENT.eyebrow}
            title={MENU_SECTION_CONTENT.heading}
            description={MENU_SECTION_CONTENT.description}
          />

          <div
            className="menu-filters"
            role="group"
            aria-label="Filter kategori menu"
          >
            <button
              type="button"
              className="filter-chip"
              aria-pressed={activeFilter === 'semua'}
              onClick={() => setActiveFilter('semua')}
            >
              Semua
            </button>
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className="filter-chip"
                aria-pressed={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {!hasVerifiedItems ? (
            <div className="menu-notice">
              <Info size={16} strokeWidth={2} aria-hidden="true" />
              <span>{MENU_SECTION_CONTENT.pendingNotice}</span>
            </div>
          ) : null}

          <div>
            <a
              href={BRAND.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <Instagram size={18} strokeWidth={2} aria-hidden="true" />
              <span>{MENU_SECTION_CONTENT.instagramCtaLabel}</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="menu-cards-wrap">
          <div className="menu-scroll-bar">
            <span className="menu-scroll-hint">Geser untuk melihat kategori</span>
            <div className="menu-scroll-nav">
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Geser menu ke kiri"
                onClick={() => scrollTrack(-1)}
              >
                <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Geser menu ke kanan"
                onClick={() => scrollTrack(1)}
              >
                <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div ref={trackRef} className="menu-track menu-track--four">
            {hasVerifiedItems
              ? visibleItems.map((item) => (
                  <article key={item.id} className="menu-card">
                    <EditorialMedia
                      asset={item.media}
                      className="menu-card__media"
                      interactive
                      compact
                    />
                    <div className="menu-card__body">
                      <div className="menu-card__top">
                        <h3 className="menu-card__title">{item.name}</h3>
                        {item.priceLabel ? (
                          <span className="menu-card__status">
                            {item.priceLabel}
                          </span>
                        ) : null}
                      </div>
                      {item.description ? (
                        <p className="menu-card__note">{item.description}</p>
                      ) : null}
                    </div>
                  </article>
                ))
              : visibleCategories.map((category) => (
                  <article key={category.id} className="menu-card">
                    <EditorialMedia
                      asset={category.media}
                      className="menu-card__media"
                      interactive
                      compact
                    />
                    <div className="menu-card__body">
                      <div className="menu-card__top">
                        <h3 className="menu-card__title">{category.label}</h3>
                        <span className="menu-card__status">
                          {category.statusLabel}
                        </span>
                      </div>
                      <p className="menu-card__note">{category.shortNote}</p>
                      <div className="menu-card__footer">
                        <a
                          href={BRAND.links.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link text-link--accent"
                        >
                          <span>Cek kabar di {BRAND.links.instagramHandle}</span>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
