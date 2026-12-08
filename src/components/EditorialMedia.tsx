import { useState } from 'react';
import { Camera } from 'lucide-react';
import type { MediaAsset } from '../data/site-content';

interface EditorialMediaProps {
  asset: MediaAsset;
  className?: string;
  radius?: 'lg' | 'xl';
  priority?: boolean;
  interactive?: boolean;
  compact?: boolean;
}

export function EditorialMedia({
  asset,
  className = '',
  radius = 'lg',
  priority = false,
  interactive = false,
  compact = false,
}: EditorialMediaProps) {
  const [failed, setFailed] = useState(false);
  const showRealImage = Boolean(asset.src) && !failed;

  return (
    <div
      className={[
        'editorial-media',
        `editorial-media--radius-${radius}`,
        interactive ? 'editorial-media--interactive' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showRealImage && asset.src ? (
        <img
          src={asset.src}
          alt={asset.alt}
          className="editorial-media__img"
          style={
            asset.objectPosition
              ? { objectPosition: asset.objectPosition }
              : undefined
          }
          loading={priority ? undefined : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className={`media-slot${compact ? ' media-slot--compact' : ''}`}
          role="img"
          aria-label={asset.alt}
        >
          {/* Subtle architectural corner geometry inspired by Sudut Kami mark */}
          <svg
            className="media-slot__geo"
            viewBox="0 0 600 450"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 140 355 L 515 115 L 515 355"
              fill="none"
              stroke="rgba(224,224,224,0.09)"
              strokeWidth="2"
            />
            <path
              d="M 465 147 L 515 115 L 515 170"
              fill="none"
              stroke="rgba(255,215,0,0.45)"
              strokeWidth="2.5"
            />
            <line
              x1="28"
              y1="28"
              x2="46"
              y2="28"
              stroke="rgba(224,224,224,0.22)"
              strokeWidth="1.2"
            />
            <line
              x1="28"
              y1="28"
              x2="28"
              y2="46"
              stroke="rgba(224,224,224,0.22)"
              strokeWidth="1.2"
            />
            <line
              x1="572"
              y1="422"
              x2="554"
              y2="422"
              stroke="rgba(224,224,224,0.22)"
              strokeWidth="1.2"
            />
            <line
              x1="572"
              y1="422"
              x2="572"
              y2="404"
              stroke="rgba(224,224,224,0.22)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="media-slot__top">
            <span className="media-slot__code">{asset.slotCode}</span>
            <span className="media-slot__ratio">{asset.recommendedRatio}</span>
          </div>

          <div className="media-slot__center">
            <span className="media-slot__badge">
              <Camera size={13} strokeWidth={2} aria-hidden="true" />
              Slot Foto Asli
            </span>
            <p className="media-slot__title">{asset.slotTitle}</p>
            {!compact ? <p className="media-slot__hint">{asset.slotHint}</p> : null}
          </div>

          <div className="media-slot__footer">
            <span className="media-slot__file">{asset.recommendedFile}</span>
          </div>
        </div>
      )}
    </div>
  );
}
