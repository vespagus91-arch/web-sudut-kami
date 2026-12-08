import { ArrowUp, ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { BRAND, FOOTER_CONTENT, NAVIGATION } from '../data/site-content';
import { BrandLogo } from './BrandLogo';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandLogo variant="footer" />
            <p className="site-footer__tagline">{BRAND.tagline}</p>
            <p className="site-footer__summary">{FOOTER_CONTENT.summary}</p>
          </div>

          <div>
            <p className="site-footer__col-title">Navigasi</p>
            <ul className="site-footer__list">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="site-footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="site-footer__col-title">Kanal Resmi</p>
            <ul className="site-footer__list">
              <li>
                <a
                  href={BRAND.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Google Maps — {BRAND.location.pinName}</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  <Instagram size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Instagram {BRAND.links.instagramHandle}</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {currentYear} {BRAND.name}. {BRAND.tagline}.
          </p>
          <a href="#beranda" className="back-to-top">
            <span>Kembali ke atas</span>
            <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
