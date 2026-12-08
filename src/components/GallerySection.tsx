import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { BRAND, GALLERY_CONTENT } from '../data/site-content';
import { EditorialMedia } from './EditorialMedia';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const items = GALLERY_CONTENT.items;

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveIndex(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKeyDown);

    // Fallback light-dismiss when native closedby="any" is unsupported (Modern Web Guidance)
    let cleanupOutside: (() => void) | undefined;
    if (
      typeof HTMLDialogElement !== 'undefined' &&
      !('closedBy' in HTMLDialogElement.prototype)
    ) {
      let pressedOutside = false;
      const isOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      const onPointerDown = (event: PointerEvent) => {
        pressedOutside = isOutside(event);
      };
      const onPointerUp = (event: PointerEvent) => {
        if (pressedOutside && isOutside(event)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKeyDown);
      cleanupOutside?.();
    };
  }, [showNext, showPrev]);

  return (
    <section id="galeri" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <Reveal className="gallery-header">
          <SectionHeading
            titleId="gallery-title"
            eyebrow={GALLERY_CONTENT.eyebrow}
            title={GALLERY_CONTENT.heading}
            description={GALLERY_CONTENT.description}
          />

          <a
            href={BRAND.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-link--accent"
          >
            <span>Lihat foto terbaru di {BRAND.links.instagramHandle}</span>
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="gallery-grid">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min(index * 0.05, 0.2)}
              className={`gallery-tile--${index}`}
            >
              <button
                type="button"
                className="gallery-tile"
                aria-label={`Buka pratinjau ${item.slotTitle}`}
                onClick={() => setActiveIndex(index)}
              >
                <EditorialMedia
                  asset={item}
                  className="gallery-tile__frame"
                  radius="lg"
                  interactive
                  compact={index >= 2 && index <= 4}
                />
                <div className="gallery-tile__caption">
                  <span>{item.caption}</span>
                  <span className="gallery-tile__zoom">
                    <Maximize2 size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Pratinjau</span>
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activeItem && activeIndex !== null ? (
          <>
            <div className="lightbox__bar">
              <div>
                <p id={titleId} className="lightbox__heading">
                  {activeItem.slotTitle}
                </p>
                <span className="lightbox__counter">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                className="lightbox__close"
                aria-label="Tutup pratinjau galeri"
                autoFocus
                onClick={closeLightbox}
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__stage">
              <div className="lightbox__media-wrap">
                <EditorialMedia asset={activeItem} radius="lg" />
              </div>
            </div>

            <div className="lightbox__footer">
              <p className="lightbox__caption">{activeItem.caption}</p>
              <div className="lightbox__controls">
                <button
                  type="button"
                  className="lightbox__nav-btn"
                  aria-label="Foto sebelumnya"
                  onClick={showPrev}
                >
                  <ChevronLeft size={20} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lightbox__nav-btn"
                  aria-label="Foto berikutnya"
                  onClick={showNext}
                >
                  <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
