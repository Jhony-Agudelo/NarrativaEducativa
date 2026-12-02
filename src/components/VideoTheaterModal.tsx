import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { DriveVideo } from '../types/presentation';

interface VideoTheaterModalProps {
  video: DriveVideo | null;
  onClose: () => void;
}

export function VideoTheaterModal({ video, onClose }: VideoTheaterModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-2 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Reproductor ampliado: ${video.title}`}
    >
      <div
        className="flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#0F172A] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              {video.axis} · Diapositiva {video.slideOrigin}
            </span>
            <h3 className="truncate text-sm font-bold text-white sm:text-base">{video.title}</h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={video.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:px-3"
            >
              <span className="hidden sm:inline">Abrir en </span>Drive
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20"
              aria-label="Cerrar video"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            src={video.embedUrl}
            title={video.title}
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
