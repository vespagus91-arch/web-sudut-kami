import { useCallback, useId, useState } from 'react';
import { MapPin, Menu } from 'lucide-react';
import { BRAND, NAVIGATION } from '../data/site-content';
import { BrandLogo } from './BrandLogo';
import { MobileNavigation } from './MobileNavigation';

export function SiteHeader() {
  const drawerId = useId();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ariaExpanded, setAriaExpanded] = useState(false);

  const handleClose = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <BrandLogo variant="header" />

          <nav className="site-nav" aria-label="Navigasi utama">
            {NAVIGATION.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              href={BRAND.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm site-header__cta"
            >
              <MapPin size={16} strokeWidth={2} aria-hidden="true" />
              <span>Temukan Lokasi</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Buka menu navigasi"
              aria-expanded={ariaExpanded}
              aria-controls={drawerId}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={22} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        id={drawerId}
        isOpen={drawerOpen}
        onClose={handleClose}
        onOpenChange={setAriaExpanded}
      />
    </>
  );
}
