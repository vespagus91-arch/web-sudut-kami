import { useCallback, useEffect, useRef } from 'react';
import { ArrowUpRight, Instagram, MapPin, X } from 'lucide-react';
import { BRAND, NAVIGATION } from '../data/site-content';

interface MobileNavigationProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: (open: boolean) => void;
}

export function MobileNavigation({
  id,
  isOpen,
  onClose,
  onOpenChange,
}: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  const slideClose = useCallback(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog?.open) return;
    if (!scroller || !hasOpenedRef.current) {
      hasOpenedRef.current = false;
      dialog.close();
      onOpenChange(false);
      onClose();
      return;
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }, [onClose, onOpenChange]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = Math.max(0.01, 1 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry || !dialog.open) return;
        if (entry.intersectionRatio >= 0.5) {
          hasOpenedRef.current = true;
        }
        if (entry.intersectionRatio >= 0.98) {
          onOpenChange(true);
        }
        if (entry.intersectionRatio < visibleThreshold && hasOpenedRef.current) {
          hasOpenedRef.current = false;
          dialog.close();
          onOpenChange(false);
          onClose();
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.5, 0.98] },
    );
    observer.observe(sheet);

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline: scroll()');

    const handleScroll = () => {
      const sheetWidth = sheet.offsetWidth || 1;
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheetWidth));
      dialog.style.setProperty('--drawer-backdrop', String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', handleScroll, { passive: true });
    }

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        slideClose();
      } else {
        onOpenChange(false);
        onClose();
      }
    };

    dialog.addEventListener('cancel', handleCancel);

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', handleScroll);
      }
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [onClose, onOpenChange, slideClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    let cancelled = false;

    if (isOpen && !dialog.open) {
      hasOpenedRef.current = false;
      dialog.showModal();
      const supportsInitialTarget =
        typeof CSS !== 'undefined' &&
        CSS.supports('scroll-initial-target', 'nearest');

      const openSheet = async () => {
        if (!supportsInitialTarget) {
          scroller.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          );
        }
        if (cancelled || !dialog.open) return;
        scroller.scrollTo({ left: sheet.offsetWidth, behavior: 'auto' });
        closeBtnRef.current?.focus({ preventScroll: true });
      };

      void openSheet();
    } else if (!isOpen && dialog.open) {
      slideClose();
    }

    return () => {
      cancelled = true;
    };
  }, [isOpen, slideClose]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className="mobile-drawer"
      aria-label="Navigasi utama Sudut Kami"
      onClick={(event) => {
        if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
          slideClose();
        }
      }}
    >
      <div ref={scrollerRef} className="mobile-drawer__scroller">
        <div className="mobile-drawer__spacer" aria-hidden="true" />
        <nav ref={sheetRef} className="mobile-drawer__sheet" aria-label="Menu mobile">
          <div>
            <div className="mobile-drawer__header">
              <span className="mobile-drawer__label">{BRAND.tagline}</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="mobile-drawer__close"
                aria-label="Tutup menu navigasi"
                onClick={slideClose}
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <ul className="mobile-drawer__nav">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mobile-drawer__link"
                    onClick={() => {
                      dialogRef.current?.close();
                      onOpenChange(false);
                      onClose();
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mobile-drawer__footer">
            <p className="mobile-drawer__meta">{BRAND.location.area}</p>
            <a
              href={BRAND.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MapPin size={18} strokeWidth={2} aria-hidden="true" />
              <span>Temukan Lokasi</span>
            </a>
            <a
              href={BRAND.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <Instagram size={18} strokeWidth={2} aria-hidden="true" />
              <span>{BRAND.links.instagramHandle}</span>
            </a>
          </div>
        </nav>
      </div>
    </dialog>
  );
}
