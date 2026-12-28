import { useEffect } from 'react';
import { Camera, X } from 'lucide-react';
import type { GalleryPlaceholderItem } from '../data/mmcvData';

interface GalleryLightboxProps {
  item: GalleryPlaceholderItem | null;
  onClose: () => void;
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-ivory text-ink w-full max-w-2xl border border-ivory-line shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-forest text-ivory flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ochre">
            <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {item.slot} · {item.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo placeholder brief"
            className="w-9 h-9 inline-flex items-center justify-center text-ivory/85 hover:text-ivory border border-forest-line hover:border-ochre transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="aspect-[16/10] bg-ivory-deep border border-dashed border-ivory-line flex flex-col items-center justify-center p-6 text-center">
            <p className="font-display font-bold text-2xl sm:text-3xl text-forest">
              {item.title}
            </p>
            <p className="mt-2 text-xs uppercase tracking-wider text-ochre-ink font-semibold tabular-nums">
              Recommended ratio: {item.ratioLabel}
            </p>
          </div>

          <h3 id="lightbox-title" className="mt-6 font-display font-bold text-2xl text-forest">
            Photography Brief
          </h3>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            {item.brief}
          </p>
          <p className="mt-4 text-xs text-ink-muted border-t border-ivory-line pt-4">
            No stock or AI-generated cultural imagery is displayed. Supply an
            official MMCV photograph with credit and guest consent where
            applicable.
          </p>
        </div>
      </div>
    </div>
  );
}
