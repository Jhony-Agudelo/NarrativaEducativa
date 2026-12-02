import { useState } from 'react';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Compass,
  Grid,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { INSTITUTION_INFO } from '../../data/presentationPart1';
import { ALL_SLIDES, HUB_GROUPS } from '../../data/presentationPart2';
import { SPATIAL_STOPS, SpatialNodeConfig } from '../../data/spatialLayout';

interface PreziHudProps {
  activeStopId: string | null;
  activeHubTabIdx: number;
  scale: number;
  isCompactMode: boolean;
  isFullscreen: boolean;
  onSelectStop: (id: string) => void;
  onJumpToSlide: (slideNumber: number) => void;
  onOpenPanorama: () => void;
  onPrevStop: () => void;
  onNextStop: () => void;
  onZoomStep: (factor: number) => void;
  onToggleFullscreen: () => void;
}

const CHAPTER_SHORTCUTS = [
  { label: 'I · 2024', stopId: 'diapositiva-1' },
  { label: 'II · CRESE', stopId: 'diapositiva-5' },
  { label: 'III · Videos 25', stopId: 'diapositiva-12' },
  { label: 'IV · Centros 26', stopId: 'estacion-consolidacion-2026' },
  { label: 'V · Impacto 26', stopId: 'diapositiva-36' },
  { label: 'VI · Territorio', stopId: 'diapositiva-43' },
  { label: 'Mirador', stopId: 'mirador-analisis' },
];

export function PreziHud({
  activeStopId,
  activeHubTabIdx,
  scale,
  isCompactMode,
  isFullscreen,
  onSelectStop,
  onJumpToSlide,
  onOpenPanorama,
  onPrevStop,
  onNextStop,
  onZoomStep,
  onToggleFullscreen,
}: PreziHudProps) {
  const [showDrawer, setShowDrawer] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'stops' | 'slides'>('stops');

  const currentIdx = activeStopId
    ? SPATIAL_STOPS.findIndex((s) => s.id === activeStopId)
    : -1;
  const currentStop: SpatialNodeConfig | undefined =
    currentIdx >= 0 ? SPATIAL_STOPS[currentIdx] : undefined;
  const currentHub =
    currentStop?.kind === 'hub' && currentStop.hubGroupId
      ? HUB_GROUPS[currentStop.hubGroupId]
      : undefined;
  const safeHubTabIdx = currentHub
    ? Math.max(0, Math.min(currentHub.tabs.length - 1, activeHubTabIdx))
    : 0;
  const currentHubTab = currentHub ? currentHub.tabs[safeHubTabIdx] : undefined;
  const activeSlideNumbers = currentHubTab
    ? currentHubTab.slideNumbers
    : currentStop?.slideNumber
      ? [currentStop.slideNumber]
      : [];

  const canFullscreen =
    typeof document !== 'undefined' && Boolean(document.documentElement.requestFullscreen);

  return (
    <>
      {/* TOP FLOATING GLASS BAR */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 p-2.5 sm:gap-3 sm:p-4">
        <div className="pointer-events-auto flex min-w-0 max-w-[54vw] items-center gap-2.5 rounded-2xl border border-white/15 bg-[#071915]/95 px-2.5 py-1.5 text-white shadow-xl sm:max-w-none sm:gap-3 sm:px-3.5 sm:py-2">
          <img
            src="/slides/slide-01-escudo.png"
            alt="Escudo I.E. El Águila"
            className="h-7 w-7 shrink-0 rounded-lg bg-white p-0.5 object-contain sm:h-8 sm:w-8"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-xs font-extrabold tracking-tight sm:text-sm">
                {INSTITUTION_INFO.narrativeTitle}
              </span>
              <span className="hidden rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 sm:inline-flex">
                2024–2026
              </span>
            </div>
            <p className="truncate text-[10px] text-white/70 sm:text-[11px]">
              {currentStop
                ? currentHub && currentHubTab
                  ? `${currentStop.label} · ${currentHubTab.tabLabel} (${safeHubTabIdx + 1}/${currentHub.tabs.length})`
                  : `${currentStop.label} · ${currentStop.shortTitle}`
                : `Vista Panorama · ${SPATIAL_STOPS.length} paradas (46 diapositivas)`}
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenPanorama}
            className={`inline-flex items-center gap-1.5 rounded-2xl border px-2.5 py-2 text-xs font-bold shadow-lg transition sm:px-3.5 ${
              activeStopId === null
                ? 'border-emerald-300 bg-emerald-400 text-[#062018]'
                : 'border-white/15 bg-[#071915]/95 text-white hover:bg-white/15'
            }`}
            title="Vista Panorama (Tecla 0)"
            aria-label="Vista Panorama"
          >
            <Compass className="h-4 w-4" />
            <span className="hidden sm:inline">Vista Panorama</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectStop('mirador-analisis')}
            className={`inline-flex items-center gap-1.5 rounded-2xl border px-2.5 py-2 text-xs font-bold shadow-lg transition sm:px-3.5 ${
              activeStopId === 'mirador-analisis'
                ? 'border-amber-300 bg-amber-400 text-[#1A202C]'
                : 'border-white/15 bg-[#071915]/95 text-white hover:bg-white/15'
            }`}
            aria-label="Resultados y análisis"
          >
            <BarChart3 className="h-4 w-4 text-emerald-300" />
            <span className="hidden md:inline">Resultados</span>
          </button>

          <button
            type="button"
            onClick={() => setShowDrawer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-[#071915]/95 px-2.5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-white/15 sm:px-3.5"
            aria-label="Abrir índice completo"
          >
            <Grid className="h-4 w-4" />
            <span className="hidden sm:inline">Índice (46)</span>
          </button>

          {canFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="hidden items-center justify-center rounded-2xl border border-white/15 bg-[#071915]/95 p-2 text-white shadow-lg transition hover:bg-white/15 sm:inline-flex"
              title="Pantalla completa (Tecla F)"
              aria-label="Alternar pantalla completa"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          )}
        </div>
      </header>

      {/* ROUTE & SLIDES DRAWER OVERLAY */}
      {showDrawer && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setShowDrawer(false)}
        >
          <div
            data-allow-scroll
            className="flex max-h-[86dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A221C] p-5 text-white shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="font-serif-display text-xl font-bold text-white sm:text-2xl">
                  Navegador de Ruta y Diapositivas (2024–2026)
                </h2>
                <p className="text-xs text-emerald-200/80">
                  Elige cualquier parada del mapa Prezi o salta directo a una diapositiva del 1 al 46
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-xl border border-white/15 bg-black/30 p-1 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setDrawerMode('stops')}
                    className={`rounded-lg px-3 py-1.5 transition ${
                      drawerMode === 'stops'
                        ? 'bg-emerald-400 text-[#062018]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Paradas ({SPATIAL_STOPS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerMode('slides')}
                    className={`rounded-lg px-3 py-1.5 transition ${
                      drawerMode === 'slides'
                        ? 'bg-emerald-400 text-[#062018]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Diapositivas (46)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDrawer(false)}
                  className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
                  aria-label="Cerrar navegador"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto pr-1">
              {drawerMode === 'stops' ? (
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {SPATIAL_STOPS.map((stop) => {
                    const active = stop.id === activeStopId;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => {
                          onSelectStop(stop.id);
                          setShowDrawer(false);
                        }}
                        className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-emerald-400 bg-emerald-500/20'
                            : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'
                        }`}
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-[#061713]"
                          style={{ backgroundColor: stop.accentHex }}
                        >
                          {stop.order}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-bold uppercase text-white/60">
                            {stop.label}
                          </p>
                          <p className="truncate text-sm font-bold text-white">{stop.shortTitle}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {ALL_SLIDES.map((s) => {
                    const isActiveSlide = activeSlideNumbers.includes(s.slideNumber);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onJumpToSlide(s.slideNumber);
                          setShowDrawer(false);
                        }}
                        className={`flex items-start gap-2.5 rounded-2xl border p-3 text-left transition ${
                          isActiveSlide
                            ? 'border-emerald-400 bg-emerald-500/20'
                            : 'border-white/10 bg-white/5 hover:border-emerald-300/60 hover:bg-white/10'
                        }`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-400/20 text-xs font-extrabold text-emerald-300">
                          {s.slideNumber}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10px] font-bold uppercase text-amber-300">
                            {s.yearTag}
                          </p>
                          <p className="line-clamp-2 text-xs font-bold leading-snug text-white">
                            {s.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM FLOATING PREZI DOCK */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col items-center gap-1.5 p-2.5 sm:gap-2 sm:p-4">
        <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-2xl border border-white/15 bg-[#071915]/95 px-3 py-2 text-white shadow-2xl sm:gap-3 sm:px-4">
          <button
            type="button"
            onClick={onPrevStop}
            className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Anterior</span>
          </button>

          {/* Desktop 6-Chapter Quick Pills */}
          <div className="hidden items-center gap-1 lg:flex">
            {CHAPTER_SHORTCUTS.map((chap) => {
              const targetStop = SPATIAL_STOPS.find((s) => s.id === chap.stopId);
              const isInRange = currentStop?.id === chap.stopId;
              return (
                <button
                  key={chap.stopId}
                  type="button"
                  onClick={() => onSelectStop(chap.stopId)}
                  title={targetStop?.shortTitle}
                  className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition ${
                    isInRange
                      ? 'bg-emerald-400 text-[#062018] shadow'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {chap.label}
                </button>
              );
            })}
          </div>

          <div className="flex min-w-[74px] flex-col items-center justify-center text-center leading-tight">
            <span className="text-xs font-bold text-emerald-300">
              {currentIdx >= 0 ? `${currentIdx + 1} / ${SPATIAL_STOPS.length}` : 'Panorama'}
            </span>
            {currentHub && (
              <span className="text-[10px] font-semibold text-amber-300">
                Subvista {safeHubTabIdx + 1}/{currentHub.tabs.length}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onNextStop}
            className="inline-flex items-center gap-1 rounded-xl bg-emerald-400 px-3.5 py-1.5 text-xs font-extrabold text-[#062018] transition hover:bg-emerald-300"
          >
            <span>Siguiente</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Zoom Controls */}
          {(!isCompactMode || activeStopId === null) && (
            <>
              <div className="h-5 w-px bg-white/15" />
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onZoomStep(0.8)}
                  className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
                  title="Alejar zoom"
                  aria-label="Alejar zoom"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="hidden min-w-[40px] text-center text-[11px] font-bold text-white/75 sm:inline">
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => onZoomStep(1.25)}
                  className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
                  title="Acercar zoom"
                  aria-label="Acercar zoom"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}
        </div>

        <p className="hidden text-[11px] font-medium text-white/55 sm:block">
          Arrastra el fondo para explorar · Rueda del mouse para zoom · Flechas{' '}
          <kbd className="rounded bg-white/10 px-1">←</kbd>{' '}
          <kbd className="rounded bg-white/10 px-1">→</kbd> para viajar ·{' '}
          <kbd className="rounded bg-white/10 px-1">0</kbd> Panorama
        </p>
      </footer>
    </>
  );
}
