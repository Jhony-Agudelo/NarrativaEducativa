import {
  ArrowRight,
  Award,
  Expand,
  Film,
  Sparkles,
  Users,
} from 'lucide-react';
import { INSTITUTION_INFO } from '../../data/presentationPart1';
import { SpatialNodeConfig } from '../../data/spatialLayout';
import { DriveVideo, PresentationSlide, SlideImage } from '../../types/presentation';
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

interface SpatialIslandProps {
  node: SpatialNodeConfig;
  slide: PresentationSlide;
  isFocused: boolean;
  isPanorama: boolean;
  onFocusNode: (id: string) => void;
  onNextNode: () => void;
  onOpenPanorama: () => void;
  onInspectImages: (images: SlideImage[], index: number, slideTitle: string) => void;
  onOpenVideoTheater: (video: DriveVideo) => void;
}

export function SpatialIsland({
  node,
  slide,
  isFocused,
  isPanorama,
  onFocusNode,
  onNextNode,
  onOpenPanorama,
  onInspectImages,
  onOpenVideoTheater,
}: SpatialIslandProps) {
  const isCover = slide.slideNumber === 1;
  const isMilestone = slide.slideNumber === 11;
  const isVideoSlide = Boolean(slide.videos && slide.videos.length > 0);

  const handleContainerClick = () => {
    if (!isFocused) {
      onFocusNode(node.id);
    }
  };

  return (
    <div
      onClick={handleContainerClick}
      style={{
        left: node.x - node.width / 2,
        top: node.y - node.height / 2,
        width: node.width,
        height: node.height,
      }}
      className={`absolute ${!isFocused ? 'cursor-pointer' : ''}`}
    >
      {/* Floating Top Badge above Island */}
      <div className="mb-2.5 flex items-center justify-between px-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#061511]/90 px-3.5 py-1 text-xs font-bold text-white">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: node.accentHex }}
          />
          <span>{node.label}</span>
          <span className="text-white/40">•</span>
          <span className="text-emerald-300">{slide.yearTag}</span>
        </div>

        {!isFocused && (
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white">
            Clic para acercar
          </span>
        )}
      </div>

      {/* Island Body */}
      <div
        className={`relative h-[calc(100%-36px)] w-full overflow-hidden rounded-[2.25rem] border shadow-2xl ${
          isCover || isMilestone
            ? 'border-emerald-300/35 bg-gradient-to-br from-[#0F3D2E] via-[#132F4C] to-[#0B2228] text-white'
            : 'border-white/60 bg-[#FAF7F0] text-[#1A202C]'
        } ${
          isFocused
            ? 'ring-4 ring-emerald-400/55'
            : 'ring-1 ring-white/20 hover:ring-2 hover:ring-emerald-300/70'
        }`}
      >
        {/* Lightweight Panorama Poster Mode */}
        {isPanorama && !isCover ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0B2620] via-[#10253A] to-[#081A16] p-8 text-white">
            <div className="flex items-center justify-between">
              <span
                className="flex h-24 w-24 items-center justify-center rounded-3xl text-5xl font-extrabold text-[#061713] shadow-lg"
                style={{ backgroundColor: node.accentHex }}
              >
                {String(slide.slideNumber).padStart(2, '0')}
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-5 py-2 text-2xl font-bold text-emerald-200">
                {slide.yearTag}
              </span>
            </div>

            <div>
              <p className="text-xl font-bold uppercase tracking-widest text-amber-300">
                {slide.hook}
              </p>
              <h3 className="mt-2 font-serif-display text-5xl font-bold leading-tight text-white">
                {node.shortTitle}
              </h3>
              <p className="mt-3 line-clamp-2 text-2xl text-white/80">{slide.title}</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xl font-semibold text-emerald-300">
              <span>
                {slide.videos
                  ? `${slide.videos.length} Videos Drive`
                  : `${slide.images.length} Evidencias`}
              </span>
              <span className="inline-flex items-center gap-2">
                Explorar parada <ArrowRight className="h-6 w-6" />
              </span>
            </div>
          </div>
        ) : (
          <>
            {/* ========= SLIDE 1: HERO PORTADA ========= */}
            {isCover && (
              <div className="relative z-10 grid h-full grid-cols-12 items-center gap-6 p-8">
                <div className="col-span-7 flex flex-col justify-between space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      key={`cover-shield-${isFocused ? 'active' : 'idle'}`}
                      className={isFocused ? 'img-anim-fade-rise' : ''}
                      style={isFocused ? { animationDelay: '120ms' } : undefined}
                    >
                      <img
                        src="/slides/slide-01-escudo.png"
                        alt="Escudo I.E. El Águila"
                        className="h-16 w-16 rounded-2xl bg-white p-1.5 shadow-xl"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-emerald-200">
                        <Sparkles className="h-3.5 w-3.5" />
                        {INSTITUTION_INFO.partLabel}
                      </span>
                      <p className="mt-1 text-sm font-bold text-white/90">
                        {INSTITUTION_INFO.name} · Belalcázar, Caldas
                      </p>
                    </div>
                  </div>

                  <div>
                    <h1 className="font-serif-display text-4xl font-bold leading-[1.08] text-white">
                      {INSTITUTION_INFO.narrativeTitle}
                    </h1>
                    <p className="mt-2.5 text-lg font-semibold leading-snug text-amber-300">
                      {INSTITUTION_INFO.narrativeSubtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                      Recorrido espacial interactivo PTAFI 3.0 & Estrategia CRESE (2024–2026) ·
                      Directivo Docente:{' '}
                      <strong className="text-white">{INSTITUTION_INFO.principal}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-xs">
                      <strong className="text-lg font-extrabold text-emerald-300">374</strong>{' '}
                      <span className="text-white/85">Estudiantes</span>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-xs">
                      <strong className="text-lg font-extrabold text-amber-300">7 Sedes</strong>{' '}
                      <span className="text-white/85">Rurales</span>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-xs">
                      <strong className="text-lg font-extrabold text-sky-300">32 Docentes</strong>{' '}
                      <span className="text-white/85">& Dinamizadores</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNextNode();
                      }}
                      className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062018] shadow-lg transition hover:bg-emerald-300"
                    >
                      Despegar el Viaje
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPanorama();
                      }}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      Ver Mapa Completo
                    </button>
                  </div>
                </div>

                <div className="col-span-5 flex items-center justify-center">
                  <div
                    key={`cover-photo-${isFocused ? 'active' : 'idle'}`}
                    className={isFocused ? 'img-anim-spring-pop' : ''}
                    style={isFocused ? { animationDelay: '300ms' } : undefined}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectImages(
                          slide.images,
                          1,
                          `Diapositiva 1 — ${INSTITUTION_INFO.narrativeTitle}`
                        );
                      }}
                      className="group relative rotate-2 overflow-hidden rounded-3xl border-4 border-white/90 bg-white p-2 shadow-2xl transition duration-300 hover:rotate-0"
                    >
                      <img
                        src="/slides/slide-01-artesania.png"
                        alt="Estudiantes Emberá Chamí con artesanías"
                        className="h-72 w-full rounded-2xl object-cover"
                      />
                      <div className="flex items-center justify-between px-2 pt-2 text-left text-xs font-bold text-[#1D3557]">
                        <span>Saberes y cultura territorial</span>
                        <Expand className="h-3.5 w-3.5 text-[#0F6B4B]" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ========= SLIDE 11: MILESTONE BRIDGE ========= */}
            {isMilestone && (
              <div className="relative z-10 flex h-full flex-col items-center justify-center p-10 text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-200">
                  <Award className="h-4 w-4" />
                  Hito de Resultados · 2024 y 2025
                </span>
                <h2 className="mt-4 max-w-3xl font-serif-display text-3xl font-bold leading-tight text-white">
                  {slide.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">
                  {slide.paragraphs[0]}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  {slide.metrics?.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3"
                    >
                      <p className="text-2xl font-extrabold text-emerald-300">{m.value}</p>
                      <p className="text-xs font-semibold text-white">{m.label}</p>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNextNode();
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-[#1A202C] shadow-lg transition hover:bg-amber-300"
                >
                  Entrar a la Sala de Videos Drive
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* ========= SLIDES CON VIDEO (12, 13, 37, 38, 46) ========= */}
            {isVideoSlide && slide.videos && (
              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-4xl flex-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C85A32]">
                      <Film className="h-4 w-4" />
                      {slide.hook} · {slide.videos.length}{' '}
                      {slide.videos.length === 1 ? 'Video en Google Drive' : 'Videos en Google Drive'}
                    </span>
                    {slide.question && (
                      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#0F6B4B]">
                        {slide.question}
                      </p>
                    )}
                    <h2 className="font-serif-display text-2xl font-bold text-[#1D3557]">
                      {slide.title}
                    </h2>
                    {slide.paragraphs.length > 0 && (
                      <div className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
                        {slide.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    )}
                  </div>

                  {slide.images.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectImages(
                          slide.images,
                          0,
                          `Diapositiva ${slide.slideNumber} — ${slide.title}`
                        );
                      }}
                      className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-[#DFD7C8] bg-white px-3.5 py-2 text-xs font-bold text-[#1D3557] shadow-xs transition hover:border-[#0F6B4B]"
                    >
                      <Expand className="h-3.5 w-3.5 text-[#0F6B4B]" />
                      Ver Collage ({slide.images.length})
                    </button>
                  )}
                </div>

                <DriveCinemaWidget
                  videos={slide.videos}
                  isActive={isFocused}
                  onOpenVideoTheater={onOpenVideoTheater}
                />
              </div>
            )}

            {/* ========= STANDARD & INTERACTIVE SPECIAL SLIDES ========= */}
            {!isCover && !isMilestone && !isVideoSlide && (
              <div className="relative z-10 grid h-full grid-cols-12 items-center gap-6 p-6 sm:p-7">
                <div
                  data-allow-scroll
                  className={`flex h-full flex-col justify-between overflow-y-auto pr-1 ${
                    slide.images.length > 0 ? 'col-span-6' : 'col-span-12'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#1D3557] px-3 py-0.5 text-xs font-bold text-white">
                        #{slide.slideNumber}
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A32]">
                        {slide.hook}
                      </span>
                    </div>

                    {slide.question && (
                      <p className="mt-2.5 text-xs font-bold uppercase tracking-wide text-[#0F6B4B]">
                        {slide.question}
                      </p>
                    )}

                    <h2 className="mt-1.5 font-serif-display text-2xl font-bold leading-tight text-[#1D3557]">
                      {slide.title}
                    </h2>

                    {slide.centerMeta && <CenterMetaBanner meta={slide.centerMeta} />}

                    <div className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-slate-700">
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

                  <div className="mt-3 flex flex-col gap-2 border-t border-[#E6DFD3] pt-2.5 text-[11px] text-slate-600">
                    <p className="leading-snug">
                      <strong className="text-[#1D3557]">Clave: </strong>
                      {slide.executiveNote}
                    </p>
                    {slide.metrics && slide.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {slide.metrics.map((metric) => (
                          <span
                            key={metric.label}
                            className="inline-flex items-center gap-1 rounded-full bg-[#0F6B4B]/10 px-2.5 py-0.5 font-bold text-[#0F6B4B]"
                          >
                            <Users className="h-3 w-3" />
                            {metric.value} {metric.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {slide.images.length > 0 && (
                  <div className="col-span-6 h-full">
                    <SlideImagesGallery
                      slide={slide}
                      isActive={isFocused}
                      onInspectImages={onInspectImages}
                    />
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
