import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Expand,
  ExternalLink,
  Film,
  MapPin,
  Maximize2,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { SEDES_COVERAGE_BREAKDOWN, SEDES_NAMED_LIST } from '../../data/analyticsPart1';
import { INSTITUTION_INFO } from '../../data/presentationPart1';
import { SpatialNodeConfig } from '../../data/spatialLayout';
import {
  DriveVideo,
  ImageEntranceStyle,
  PresentationSlide,
  SlideImage,
} from '../../types/presentation';

const IMAGE_ANIM_CYCLE: ImageEntranceStyle[][] = [
  ['spring-pop', 'glide-right'],
  ['fade-rise', 'glide-right'],
  ['glide-left', 'spring-pop'],
  ['zoom-reveal'],
  ['flip-card', 'fade-rise'],
  ['glide-left', 'spring-pop', 'glide-right'],
  ['spring-pop', 'glide-right'],
  ['flip-card', 'zoom-reveal'],
  ['spring-pop'],
  ['flip-card'],
  ['fade-rise'],
  ['fade-rise'],
  ['fade-rise'],
  ['glide-right'],
  ['fade-rise', 'spring-pop'],
  ['spring-pop'],
];

function getImageAnimClass(
  slideNumber: number,
  imgIdx: number,
  explicit?: ImageEntranceStyle
): string {
  if (explicit) return `img-anim-${explicit}`;
  const slideRow = IMAGE_ANIM_CYCLE[(slideNumber - 1) % IMAGE_ANIM_CYCLE.length];
  const style = slideRow[imgIdx % slideRow.length];
  return `img-anim-${style}`;
}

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

const CRESE_PILLARS = [
  {
    key: 'R',
    name: 'Reconciliación y Paz',
    desc: 'Convivencia escolar, música («Volando con Notas de Paz») y resolución pacífica en aula.',
    color: 'bg-emerald-500/15 text-emerald-800 border-emerald-400/50',
  },
  {
    key: 'E',
    name: 'Enfoque Antirracista',
    desc: 'Diálogo intercultural respetuoso entre estudiantes Emberá Chamí (70%) y mestizos (30%).',
    color: 'bg-amber-500/15 text-amber-900 border-amber-400/50',
  },
  {
    key: 'S',
    name: 'Socioemocional',
    desc: 'Bienestar emocional, juego cooperativo, liderazgo infantil y acompañamiento cercano.',
    color: 'bg-sky-500/15 text-sky-900 border-sky-400/50',
  },
  {
    key: 'C',
    name: 'Cambio Climático',
    desc: 'Cuidado del territorio rural en «El Club del Agua» y «El Jardín de la Vida».',
    color: 'bg-rose-500/15 text-rose-900 border-rose-400/50',
  },
];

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
  const [selectedCulture, setSelectedCulture] = useState<'embera' | 'mestizo'>('embera');
  const [selectedSede, setSelectedSede] = useState<string>(SEDES_NAMED_LIST[0]);
  const [selectedCrese, setSelectedCrese] = useState<number>(0);
  const [selectedCenterIdx, setSelectedCenterIdx] = useState<number>(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);
  const [embedVideo, setEmbedVideo] = useState<boolean>(false);

  const isCover = slide.slideNumber === 1;
  const isMilestone = slide.slideNumber === 11;
  const isVideoSlide = Boolean(slide.videos && slide.videos.length > 0);
  const activeVideo = slide.videos?.[activeVideoIdx];

  // When zoomed out (not focused), clicking the island flies right into it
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
        } ${isFocused ? 'ring-4 ring-emerald-400/55' : 'ring-1 ring-white/20 hover:ring-2 hover:ring-emerald-300/70'}`}
      >
        {/* Lightweight Panorama Poster Mode (avoids mounting 22 hidden images at low scale) */}
        {isPanorama && !isCover ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0B2620] via-[#10253A] to-[#081A16] p-8 text-white">
            <div className="flex items-center justify-between">
              <span
                className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-extrabold text-[#061713] shadow-lg"
                style={{ backgroundColor: node.accentHex }}
              >
                {String(slide.slideNumber).padStart(2, '0')}
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-lg font-bold text-emerald-200">
                {slide.yearTag}
              </span>
            </div>

            <div>
              <p className="text-lg font-bold uppercase tracking-widest text-amber-300">
                {slide.hook}
              </p>
              <h3 className="mt-2 font-serif-display text-4xl font-bold leading-tight text-white">
                {node.shortTitle}
              </h3>
              <p className="mt-3 line-clamp-2 text-xl text-white/80">{slide.title}</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-lg font-semibold text-emerald-300">
              <span>{slide.videos ? `${slide.videos.length} Videos Drive` : `${slide.images.length} Evidencias`}</span>
              <span className="inline-flex items-center gap-2">
                Explorar parada <ArrowRight className="h-5 w-5" />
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
                  Directivo Docente: <strong className="text-white">{INSTITUTION_INFO.principal}</strong>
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

        {/* ========= SLIDES 12 & 13: SALA DE CINE GOOGLE DRIVE ========= */}
        {isVideoSlide && slide.videos && activeVideo && (
          <div className="relative z-10 flex h-full flex-col justify-between p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C85A32]">
                  <Film className="h-4 w-4" />
                  {slide.hook} · {slide.videos.length} Videos en Google Drive
                </span>
                <h2 className="font-serif-display text-2xl font-bold text-[#1D3557]">
                  {slide.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenVideoTheater(activeVideo);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D3557] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#142842]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Pantalla Cine
              </button>
            </div>

            <div className="mt-4 grid flex-1 grid-cols-12 gap-5 overflow-hidden">
              {/* Selector buttons */}
              <div data-allow-scroll className="col-span-5 flex flex-col justify-between gap-2 overflow-y-auto pr-1">
                {slide.videos.map((v, idx) => {
                  const selected = idx === activeVideoIdx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveVideoIdx(idx);
                        setEmbedVideo(true);
                      }}
                      className={`flex flex-col rounded-2xl border p-3.5 text-left transition ${
                        selected
                          ? 'border-[#C85A32] bg-gradient-to-r from-[#C85A32] to-[#A84320] text-white shadow-md'
                          : 'border-[#E6DFD3] bg-white text-[#1A202C] hover:border-[#C85A32]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            selected ? 'text-amber-200' : 'text-[#0F6B4B]'
                          }`}
                        >
                          {v.axis}
                        </span>
                        <Play className={`h-3.5 w-3.5 ${selected ? 'fill-white' : 'text-[#C85A32]'}`} />
                      </div>
                      <p className="mt-1 text-sm font-bold leading-snug">{v.title}</p>
                      <p
                        className={`mt-1 line-clamp-2 text-[11px] leading-snug ${
                          selected ? 'text-white/85' : 'text-slate-600'
                        }`}
                      >
                        {v.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Live Drive Screen */}
              <div className="col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#DFD7C8] bg-[#0B1524] shadow-lg">
                <div className="relative flex-1 bg-black">
                  {embedVideo && isFocused ? (
                    <iframe
                      key={activeVideo.driveFileId}
                      src={activeVideo.embedUrl}
                      title={activeVideo.title}
                      className="h-full w-full border-0"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEmbedVideo(true);
                      }}
                      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1D3557] via-[#133D42] to-[#0F6B4B] p-6 text-center text-white transition hover:brightness-110"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 ring-2 ring-white/50">
                        <Play className="ml-1 h-7 w-7 fill-white text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                          {activeVideo.axis}
                        </p>
                        <p className="mt-1 text-base font-bold">{activeVideo.title}</p>
                        <p className="mt-1 text-xs text-white/80">
                          Haz clic para reproducir el video desde Google Drive
                        </p>
                      </div>
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between bg-white px-4 py-2 text-xs">
                  <span className="truncate font-bold text-[#1D3557]">{activeVideo.title}</span>
                  <a
                    href={activeVideo.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex shrink-0 items-center gap-1 font-bold text-[#0F6B4B] hover:underline"
                  >
                    Abrir en Drive <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========= STANDARD & INTERACTIVE SPECIAL SLIDES ========= */}
        {!isCover && !isMilestone && !isVideoSlide && (
          <div className="relative z-10 grid h-full grid-cols-12 items-center gap-6 p-6 sm:p-7">
            {/* Left Narrative Column */}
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

                <div className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-slate-700">
                  {slide.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              {/* INTERACTIVE WIDGET: SLIDE 3 (70% Emberá / 30% Mestizo) */}
              {slide.slideNumber === 3 && (
                <div className="mt-3 rounded-2xl border border-[#E3DDD0] bg-white p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCulture('embera');
                      }}
                      className={`flex-1 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${
                        selectedCulture === 'embera'
                          ? 'bg-[#0F6B4B] text-white shadow'
                          : 'bg-[#F5F2EA] text-[#1A202C]'
                      }`}
                    >
                      <span className="block text-lg font-extrabold">70%</span>
                      Etnia Emberá Chamí
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCulture('mestizo');
                      }}
                      className={`flex-1 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${
                        selectedCulture === 'mestizo'
                          ? 'bg-[#C85A32] text-white shadow'
                          : 'bg-[#F5F2EA] text-[#1A202C]'
                      }`}
                    >
                      <span className="block text-lg font-extrabold">30%</span>
                      Campesinos Mestizos
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    {selectedCulture === 'embera'
                      ? 'Mayoría estudiantil acompañada por docentes Emberá o dinamizadores en diálogo con la cultura propia.'
                      : 'Comunidad campesina integrada con docentes mestizos («cajuma»), construyendo convivencia intercultural.'}
                  </p>
                </div>
              )}

              {/* INTERACTIVE WIDGET: SLIDE 4 (7 Sedes Orbital Selector) */}
              {slide.slideNumber === 4 && (
                <div className="mt-3 rounded-2xl border border-[#E3DDD0] bg-white p-3.5 shadow-2xs">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-[#1D3557]">
                      <MapPin className="h-3.5 w-3.5 text-[#C85A32]" />
                      Explora las 7 sedes:
                    </span>
                    <span className="font-semibold text-[#0F6B4B]">{selectedSede}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SEDES_NAMED_LIST.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSede(s);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                          selectedSede === s
                            ? 'bg-[#1D3557] text-white'
                            : 'bg-[#F4F1EA] text-slate-700 hover:bg-[#E7E2D6]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                    {SEDES_COVERAGE_BREAKDOWN.map((item) => (
                      <div key={item.label} className="rounded-lg bg-[#FAF8F4] px-2.5 py-1.5">
                        <strong className="text-[#1D3557]">{item.count} sedes:</strong>{' '}
                        {item.label.replace('Sedes ', '')}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* INTERACTIVE WIDGET: SLIDE 5 (4 Pilares CRESE) */}
              {slide.slideNumber === 5 && (
                <div className="mt-3 rounded-2xl border border-[#E3DDD0] bg-white p-3.5 shadow-2xs">
                  <div className="flex flex-wrap gap-1.5">
                    {CRESE_PILLARS.map((pillar, idx) => (
                      <button
                        key={pillar.name}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCrese(idx);
                        }}
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                          selectedCrese === idx
                            ? pillar.color
                            : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {pillar.name}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs leading-snug text-slate-700">
                    {CRESE_PILLARS[selectedCrese].desc}
                  </p>
                </div>
              )}

              {/* INTERACTIVE WIDGET: SLIDE 8 (6 Centros Base Radial Selector) */}
              {slide.slideNumber === 8 && slide.bullets && (
                <div className="mt-3 rounded-2xl border border-[#E3DDD0] bg-white p-3.5 shadow-2xs">
                  <div className="grid grid-cols-2 gap-1.5">
                    {slide.bullets.map((center, idx) => (
                      <button
                        key={center}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCenterIdx(idx);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-[11px] font-bold transition ${
                          selectedCenterIdx === idx
                            ? 'bg-[#D99B26] text-[#1A202C] shadow-xs'
                            : 'bg-[#FAF8F4] text-slate-700 hover:bg-[#EFECE4]'
                        }`}
                      >
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black/10 text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-1">{center.replace(/[«»]/g, '')}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDE 16 BULLETS (4 Gestiones) */}
              {slide.slideNumber === 16 && slide.bullets && (
                <ul className="mt-3 space-y-1.5">
                  {slide.bullets.map((b, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                        idx === 3
                          ? 'border border-amber-300 bg-amber-50 text-amber-950'
                          : 'bg-white text-slate-700'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          idx === 3 ? 'text-amber-600' : 'text-[#0F6B4B]'
                        }`}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Bottom executive insight bar */}
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E6DFD3] pt-2.5 text-[11px] text-slate-600">
                <span className="line-clamp-1">
                  <strong className="text-[#1D3557]">Clave: </strong>
                  {slide.executiveNote}
                </span>
                {slide.metrics && slide.metrics[0] && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0F6B4B]/10 px-2.5 py-0.5 font-bold text-[#0F6B4B]">
                    <Users className="h-3 w-3" />
                    {slide.metrics[0].value} {slide.metrics[0].label}
                  </span>
                )}
              </div>
            </div>

            {/* Right Visual Column (Organic Tilted Frames) */}
            {slide.images.length > 0 && (
              <div
                className={`col-span-6 flex h-full items-center justify-center ${
                  slide.images.length === 1
                    ? ''
                    : slide.images.length === 2
                      ? 'grid grid-cols-2 gap-3'
                      : 'grid grid-cols-2 gap-2.5'
                }`}
              >
                {slide.images.map((img, idx) => {
                  const tiltClass =
                    slide.images.length === 1
                      ? 'rotate-[-1deg] hover:rotate-0'
                      : idx % 2 === 0
                        ? 'rotate-[-2deg] hover:rotate-0'
                        : 'rotate-[2deg] hover:rotate-0';
                  const spanLast =
                    slide.images.length === 3 && idx === 2 ? 'col-span-2' : '';

                  const animClass = isFocused
                    ? getImageAnimClass(slide.slideNumber, idx, img.animation)
                    : '';

                  return (
                    <div
                      key={`${img.src}-${isFocused ? 'active' : 'idle'}`}
                      className={`${spanLast} ${slide.images.length === 1 ? 'w-full' : ''} ${animClass}`}
                      style={
                        isFocused
                          ? { animationDelay: `${300 + idx * 180}ms` }
                          : undefined
                      }
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectImages(
                            slide.images,
                            idx,
                            `Diapositiva ${slide.slideNumber} — ${slide.title}`
                          );
                        }}
                        className={`group relative w-full overflow-hidden rounded-2xl border-4 border-white bg-white p-1.5 text-left shadow-xl transition duration-300 ${tiltClass}`}
                      >
                        <div
                          className={`flex items-center justify-center overflow-hidden rounded-xl bg-[#F3EFE6] ${
                            slide.images.length === 1
                              ? 'h-[410px] w-full'
                              : slide.images.length === 3
                                ? 'h-44 w-full'
                                : 'h-80 w-full'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-bold text-white">
                          <Expand className="h-2.5 w-2.5" />
                          Zoom
                        </span>
                        <p className="mt-1.5 line-clamp-1 px-1 text-[11px] font-semibold text-slate-600">
                          {img.caption}
                        </p>
                      </button>
                    </div>
                  );
                })}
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
