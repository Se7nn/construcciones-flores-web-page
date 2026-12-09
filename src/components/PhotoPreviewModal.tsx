import { useEffect } from 'react';
import { type ServiceValue } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export interface InspectablePhoto {
  id: string;
  slotCode: string;
  title: string;
  alt: string;
  description: string;
  imageUrl: string;
  relatedService: ServiceValue;
}

interface PhotoPreviewModalProps {
  item: InspectablePhoto | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onQuoteService: (service: ServiceValue) => void;
}

export function PhotoPreviewModal({
  item,
  onClose,
  onPrev,
  onNext,
  onQuoteService,
}: PhotoPreviewModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-title"
      className="fixed inset-0 z-50 bg-brand-navy/85 flex items-center justify-center p-gutter-md"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest border border-outline-variant rounded max-w-3xl w-full overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-md md:px-gutter-lg py-gutter-sm md:py-gutter-md border-b border-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="font-label text-label-md text-secondary uppercase shrink-0">
              {item.slotCode}
            </span>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <h3
              id="photo-modal-title"
              className="font-headline text-title-md md:text-title-lg text-on-surface truncate"
            >
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Fotografía anterior"
              className="inline-flex items-center justify-center w-9 h-9 border border-outline-variant rounded text-on-surface hover:bg-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Siguiente fotografía"
              className="inline-flex items-center justify-center w-9 h-9 border border-outline-variant rounded text-on-surface hover:bg-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_right
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista ampliada"
              className="inline-flex items-center justify-center w-9 h-9 border border-outline-variant rounded text-on-surface hover:bg-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="bg-brand-navy border-b border-outline-variant flex items-center justify-center">
          <ResilientImage
            src={item.imageUrl}
            alt={item.alt}
            className="w-full max-h-[62vh] object-contain"
            fallbackLabel={item.title}
          />
        </div>

        <div className="p-gutter-md md:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-md text-on-surface-variant">
            {item.description}
          </p>

          <button
            type="button"
            onClick={() => {
              onClose();
              onQuoteService(item.relatedService);
            }}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-secondary text-on-secondary font-body text-label-lg hover:bg-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Cotizar obra similar</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
