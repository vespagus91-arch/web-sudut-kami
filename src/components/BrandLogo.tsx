import { useState } from 'react';
import { BRAND } from '../data/site-content';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  href?: string;
}

export function BrandLogo({ variant = 'header', href = '#beranda' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <a
      href={href}
      className={`brand-logo brand-logo--${variant}`}
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
    >
      {!imageError ? (
        <img
          src={BRAND.logo.src}
          alt={BRAND.logo.alt}
          width={BRAND.logo.width}
          height={BRAND.logo.height}
          className="brand-logo__img"
          decoding="async"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="brand-logo__fallback">
          <span className="brand-logo__wordmark">{BRAND.name}</span>
          <span className="brand-logo__tagline">{BRAND.tagline}</span>
        </span>
      )}
    </a>
  );
}
