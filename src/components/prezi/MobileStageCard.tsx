import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { INSTITUTION_INFO } from '../../data/presentationPart1';
import { ALL_SLIDES, HUB_GROUPS } from '../../data/presentationPart2';
import { SPATIAL_STOPS } from '../../data/spatialLayout';
import { DriveVideo, SlideImage } from '../../types/presentation';
import {
  CenterMetaBanner,
  CentrosBaseWidget,
  CresePillarsWidget,
  CultureSplitWidget,
  DriveCinemaWidget,
  GestionesList,
  SedesSelectorWidget,
  SlideImagesGallery,
} from './SlideWidgets';
import { AnalyticsBody } from './SummitAnalyticsIsland';

interface MobileStageCardProps {
  activeStopId: string;
  activeHubTabIdx: number;
  onSelectHubTab: (stopId: string, tabIdx: number) => void;
  onNextNode: () => void;
  onPrevNode: () => void;
  onOpenPanorama: () => void;
  onInspectImages: (images: SlideImage[], index: number, slideTitle: string) => void;
  onOpenVideoTheater: (video: DriveVideo) => void;
  onJumpToSlide: (slideNumber: number) => void;
}

export function MobileStageCard({
  activeStopId,
  activeHubTabIdx,
  onSelectHubTab,
  onNextNode,
  onPrevNode,
  onOpenPanorama,
  onInspectImages,
  onOpenVideoTheater,
  onJumpToSlide,
}: MobileStageCardProps) {
  const stop = SPATIAL_STOPS.find((s) => s.id === activeStopId);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const cardScrollRef = useRef<HTMLDivElement>(null);

  const hub = stop?.hubGroupId ? HUB_GROUPS[stop.hubGroupId] : undefined;
  const safeHubTabIdx = hub
    ? Math.max(0, Math.min(hub.tabs.length - 1, activeHubTabIdx))
    : 0;

  useEffect(() => {
    if (cardScrollRef.current) {
      cardScrollRef.current.scrollTop = 0;
    }
  }, [activeStopId, safeHubTabIdx]);

  if (!stop) return null;

  const slide =
    stop.kind === 'slide'
      ? ALL_SLIDES.find((s) => s.slideNumber === stop.slideNumber)
      : undefined;

  const isCover = slide?.slideNumber === 1;
  const isMilestone = slide?.slideNumber === 11;
  const isVideoSlide = Boolean(slide?.videos && slide.videos.length > 0);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a, iframe')) return;
    swipeStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!swipeStart.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - swipeStart.current.x;
    const dy = e.changedTouches[0].clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) onNextNode();
      else onPrevNode();
    }
  };

  // Hub tab active slides
  const activeHubTab = hub ? (hub.tabs[safeHubTabIdx] ?? hub.tabs[0]) : undefined;
  const hubSlides = activeHubTab
    ? activeHubTab.slideNumbers
        .map((n) => ALL_SLIDES.find((s) => s.slideNumber === n))
        .filter((s): s is NonNullable<typeof s> => Boolean(s))
    : [];
  const hubPrimary = hubSlides[0];
  const hubGallerySlide = hubPrimary
    ? {
        ...hubPrimary,
        title: hubSlides.map((s) => s.title).join(' / '),
        images: hubSlides.flatMap((s) => s.images),
      }
    : null;

  return (
    <div
      className="fixed inset-x-0 bottom-[66px] top-[62px] z-20 flex items-center justify-center bg-[#051410]/55 px-3 py-2"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        ref={cardScrollRef}
        key={stop.id}
        data-allow-scroll
        className={`card-fade-in relative max-h-full w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border shadow-2xl touch-pan-y ${
          isCover || isMilestone
            ? 'border-emerald-300/35 bg-gradient-to-br from-[#0F3D2E] via-[#132F4C] to-[#0B2228] text-white'
            : 'border-white/60 bg-[#FAF7F0] text-[#1A202C]'
        }`}
      >
        {/* Mirador de Resultados (Stop 31) */}
        {stop.kind === 'analytics' && (
          <div className="p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D3557] px-3 py-1 text-xs font-bold text-white">
                <BarChart3 className="h-3.5 w-3.5 text-emerald-300" />
                {stop.label}
              </span>
              <span className="text-xs font-bold text-[#0F6B4B]">Balance 2024–2026</span>
            </div>
            <h2 className="mb-4 font-serif-display text-xl font-bold text-[#1D3557] sm:text-2xl">
              Resultados y Análisis PTAFI 3.0 & CRESE
            </h2>
            <AnalyticsBody
              compact
              onOpenVideoTheater={onOpenVideoTheater}
              onJumpToSlide={onJumpToSlide}
            />
          </div>
        )}

        {/* Hub Stations (Centros 2026, Consolidación 17-18, Red Apoyo 40-42) */}
        {stop.kind === 'hub' && hub && hubPrimary && hubGallerySlide && (
          <div className="flex flex-col gap-3.5 p-4 sm:p-6">
            <div className="border-b border-[#E6DFD3] pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F6B4B]">
                  <Layers className="h-3.5 w-3.5" />
                  {hub.badge}
                </span>
                <div className="inline-flex items-center gap-1 rounded-full border border-[#E2DBD0] bg-white px-1.5 py-0.5 text-[11px] font-bold text-slate-600">
                  <button
                    type="button"
                    disabled={safeHubTabIdx <= 0}
                    onClick={() => onSelectHubTab(stop.id, safeHubTabIdx - 1)}
                    className="rounded-full p-0.5 transition hover:bg-slate-100 disabled:opacity-35"
                    aria-label="Subdiapositiva anterior"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-1">
                    {safeHubTabIdx + 1} / {hub.tabs.length}
                  </span>
                  <button
                    type="button"
                    disabled={safeHubTabIdx >= hub.tabs.length - 1}
                    onClick={() => onSelectHubTab(stop.id, safeHubTabIdx + 1)}
                    className="rounded-full p-0.5 transition hover:bg-slate-100 disabled:opacity-35"
                    aria-label="Siguiente subdiapositiva"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <h2 className="mt-1 font-serif-display text-lg font-bold text-[#1D3557] sm:text-xl">
                {hub.title}
              </h2>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {hub.tabs.map((tab, idx) => (
                  <button
                    key={tab.tabId}
                    type="button"
                    onClick={() => onSelectHubTab(stop.id, idx)}
                    className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                      idx === safeHubTabIdx
                        ? 'bg-[#1D3557] text-white shadow'
                        : 'border border-[#E2DBD0] bg-white text-slate-700'
                    }`}
                  >
                    {tab.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            <div key={activeHubTab?.tabId} className="card-fade-in flex flex-col gap-3.5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#1D3557] px-2.5 py-0.5 text-xs font-bold text-white">
                    {hubSlides.length > 1
                      ? `Diapositivas ${hubSlides.map((s) => s.slideNumber).join(' y ')}`
                      : `Diapositiva ${hubPrimary.slideNumber}`}
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C85A32]">
                    {hubPrimary.hook}
                  </span>
                </div>

                {hubPrimary.question && (
                  <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[#0F6B4B]">
                    {hubPrimary.question}
                  </p>
                )}

                <h3 className="mt-1 font-serif-display text-xl font-bold leading-snug text-[#1D3557]">
                  {hubPrimary.title}
                </h3>

                {hubPrimary.centerMeta && <CenterMetaBanner meta={hubPrimary.centerMeta} />}

                <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                  {hubSlides.map((s) =>
                    s.paragraphs.map((p, pIdx) => <p key={`${s.id}-${pIdx}`}>{p}</p>)
                  )}
                </div>
              </div>

              <SlideImagesGallery
                key={activeHubTab?.tabId}
                slide={hubGallerySlide}
                isActive
                compact
                onInspectImages={onInspectImages}
              />

              <div className="border-t border-[#E6DFD3] pt-3 text-xs text-slate-600">
                <strong className="text-[#1D3557]">Clave: </strong>
                {hubSlides[hubSlides.length - 1].executiveNote}
              </div>
            </div>
          </div>
        )}

        {/* Slide 1: Cover */}
        {slide && isCover && (
          <div className="flex flex-col gap-5 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="img-anim-fade-rise" style={{ animationDelay: '100ms' }}>
                <img
                  src="/slides/slide-01-escudo.png"
                  alt="Escudo I.E. El Águila"
                  className="h-14 w-14 rounded-2xl bg-white p-1.5 shadow-lg"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                  <Sparkles className="h-3 w-3" />
                  {INSTITUTION_INFO.partLabel}
                </span>
                <p className="mt-0.5 truncate text-xs font-bold text-white/90">
                  {INSTITUTION_INFO.name} · Belalcázar
                </p>
              </div>
            </div>

            <div>
              <h1 className="font-serif-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                {INSTITUTION_INFO.narrativeTitle}
              </h1>
              <p className="mt-2 text-sm font-semibold text-amber-300 sm:text-base">
                {INSTITUTION_INFO.narrativeSubtitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/80">
                PTAFI 3.0 & CRESE (2024–2026) · Directivo Docente:{' '}
                <strong className="text-white">{INSTITUTION_INFO.principal}</strong>
              </p>
            </div>

            <div className="img-anim-spring-pop" style={{ animationDelay: '220ms' }}>
              <button
                type="button"
                onClick={() =>
                  onInspectImages(
                    slide.images,
                    1,
                    `Diapositiva 1 — ${INSTITUTION_INFO.narrativeTitle}`
                  )
                }
                className="relative w-full overflow-hidden rounded-2xl border-4 border-white/90 bg-white p-1.5 text-left shadow-xl"
              >
                <img
                  src="/slides/slide-01-artesania.png"
                  alt="Estudiantes Emberá Chamí con artesanías"
                  className="h-48 w-full rounded-xl object-cover sm:h-60"
                />
                <div className="flex items-center justify-between px-1 pt-1.5 text-xs font-bold text-[#1D3557]">
                  <span>Saberes y cultura territorial</span>
                  <Expand className="h-3.5 w-3.5 text-[#0F6B4B]" />
                </div>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-white/15 bg-white/10 p-2">
                <p className="text-base font-extrabold text-emerald-300">374</p>
                <p className="text-[10px] text-white/80">Estudiantes</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-2">
                <p className="text-base font-extrabold text-amber-300">46 Diap.</p>
                <p className="text-[10px] text-white/80">14 Videos Drive</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-2">
                <p className="text-base font-extrabold text-sky-300">32</p>
                <p className="text-[10px] text-white/80">Docentes</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onNextNode}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-extrabold text-[#062018] shadow-lg"
              >
                Despegar Viaje
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPanorama}
                className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-xs font-bold text-white"
              >
                Mapa Completo
              </button>
            </div>
          </div>
        )}

        {/* Slide 11: Milestone Bridge */}
        {slide && isMilestone && (
          <div className="flex flex-col items-center p-6 text-center sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              <Award className="h-3.5 w-3.5" />
              Hito de Resultados · 2024 y 2025
            </span>
            <h2 className="mt-4 font-serif-display text-2xl font-bold leading-snug text-white">
              {slide.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">{slide.paragraphs[0]}</p>
            <div className="mt-5 grid w-full grid-cols-3 gap-2">
              {slide.metrics?.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-2 py-3"
                >
                  <p className="text-lg font-extrabold text-emerald-300">{m.value}</p>
                  <p className="text-[10px] font-semibold text-white">{m.label}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={onNextNode}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-[#1A202C] shadow-lg"
            >
              Ver Videos en Google Drive
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Video Slides (12, 13, 37, 38, 46) */}
        {slide && isVideoSlide && slide.videos && (
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C85A32]">
                <Film className="h-3.5 w-3.5" />
                Diapositiva {slide.slideNumber} · {slide.videos.length}{' '}
                {slide.videos.length === 1 ? 'Video Drive' : 'Videos Drive'}
              </span>

              {slide.images.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onInspectImages(
                      slide.images,
                      0,
                      `Diapositiva ${slide.slideNumber} — ${slide.title}`
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-[#DFD7C8] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1D3557]"
                >
                  <Expand className="h-3 w-3 text-[#0F6B4B]" />
                  Ver Collage
                </button>
              )}
            </div>

            {slide.question && (
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[#0F6B4B]">
                {slide.question}
              </p>
            )}
            <h2 className="mt-1 font-serif-display text-xl font-bold leading-snug text-[#1D3557]">
              {slide.title}
            </h2>
            {slide.paragraphs.length > 0 && (
              <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                {slide.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            )}
            <DriveCinemaWidget
              videos={slide.videos}
              isActive
              compact
              onOpenVideoTheater={onOpenVideoTheater}
            />
          </div>
        )}

        {/* Standard & Interactive Narrative Slides */}
        {slide && !isCover && !isMilestone && !isVideoSlide && (
          <div className="flex flex-col gap-4 p-4 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1D3557] px-2.5 py-0.5 text-xs font-bold text-white">
                  #{slide.slideNumber}
                </span>
                <span className="rounded-full bg-[#0F6B4B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F6B4B]">
                  {slide.yearTag}
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C85A32]">
                  {slide.hook}
                </span>
              </div>

              {slide.question && (
                <p className="mt-2.5 text-xs font-bold uppercase tracking-wide text-[#0F6B4B]">
                  {slide.question}
                </p>
              )}

              <h2 className="mt-1 font-serif-display text-xl font-bold leading-snug text-[#1D3557] sm:text-2xl">
                {slide.title}
              </h2>

              {slide.centerMeta && <CenterMetaBanner meta={slide.centerMeta} />}

              <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                {slide.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {slide.slideNumber === 3 && <CultureSplitWidget />}
            {slide.slideNumber === 4 && <SedesSelectorWidget />}
            {slide.slideNumber === 5 && <CresePillarsWidget />}
            {slide.slideNumber === 8 && slide.bullets && (
              <CentrosBaseWidget bullets={slide.bullets} />
            )}
            {slide.slideNumber === 16 && slide.bullets && (
              <GestionesList bullets={slide.bullets} />
            )}

            <SlideImagesGallery
              slide={slide}
              isActive
              compact
              onInspectImages={onInspectImages}
            />

            <div className="flex flex-col gap-2 border-t border-[#E6DFD3] pt-3 text-xs text-slate-600">
              <span>
                <strong className="text-[#1D3557]">Clave: </strong>
                {slide.executiveNote}
              </span>
              {slide.metrics && slide.metrics.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {slide.metrics.map((metric) => (
                    <span
                      key={metric.label}
                      className="inline-flex items-center gap-1 rounded-full bg-[#0F6B4B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F6B4B]"
                    >
                      <Users className="h-3 w-3" />
                      {metric.value} {metric.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
