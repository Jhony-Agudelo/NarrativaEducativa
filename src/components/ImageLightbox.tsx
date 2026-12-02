import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SlideImage } from '../types/presentation';

interface ImageLightboxProps {
  images: SlideImage[];
  currentIndex: number;
  slideTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  slideTitle,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const image = images[currentIndex];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, hasMultiple, images.length, onChangeIndex, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Visor de imagen: ${image.caption}`}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#111827] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="min-w-0 pr-4">
            <p className="truncate text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {slideTitle}
            </p>
            <p className="truncate text-sm text-white/90">{image.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Cerrar visor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-black/60 p-4">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white ring-1 ring-white/20 transition hover:bg-black/80"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white ring-1 ring-white/20 transition hover:bg-black/80"
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-2.5 text-xs text-white/70">
            Imagen {currentIndex + 1} de {images.length} · Usa las flechas ← → para navegar
          </div>
        )}
      </div>
    </div>
  );
}
