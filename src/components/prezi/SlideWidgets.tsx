import { useState } from 'react';
import {
  CheckCircle2,
  Expand,
  ExternalLink,
  GraduationCap,
  MapPin,
  Play,
  UserCheck,
} from 'lucide-react';
import { SEDES_COVERAGE_BREAKDOWN, SEDES_NAMED_LIST } from '../../data/analyticsPart1';
import {
  CenterMeta2026,
  DriveVideo,
  ImageEntranceStyle,
  PresentationSlide,
  SlideImage,
} from '../../types/presentation';

export const CRESE_PILLARS = [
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
  // Part 2 (17-46)
  ['zoom-reveal'],
  ['fade-rise'],
  ['spring-pop', 'glide-right'],
  ['glide-left'],
  ['flip-card'],
  ['fade-rise'],
  ['spring-pop'],
  ['glide-left'],
  ['glide-right'],
  ['spring-pop', 'fade-rise'],
  ['flip-card', 'glide-right'],
  ['zoom-reveal'],
  ['spring-pop'],
  ['glide-left', 'spring-pop', 'glide-right'],
  ['fade-rise', 'flip-card'],
  ['glide-right'],
  ['zoom-reveal'],
  ['flip-card', 'fade-rise'],
  ['spring-pop', 'glide-left'],
  ['zoom-reveal'],
  ['fade-rise'],
  ['spring-pop'],
  ['glide-left', 'spring-pop', 'glide-right'],
  ['fade-rise'],
  ['flip-card'],
  ['glide-right'],
  ['zoom-reveal'],
  ['spring-pop', 'fade-rise'],
  ['flip-card'],
  ['fade-rise'],
];

export function CenterMetaBanner({ meta }: { meta: CenterMeta2026 }) {
  return (
    <div className="mt-2.5 grid grid-cols-1 gap-1.5 rounded-2xl border border-[#E2DBD0] bg-white p-2.5 text-[11px] sm:grid-cols-3">
      <div className="flex items-center gap-1.5 rounded-xl bg-[#FAF8F4] px-2.5 py-1.5">
        <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#0F6B4B]" />
        <div className="min-w-0">
          <span className="block text-[9px] font-bold uppercase text-slate-400">Líder</span>
          <span className="block truncate font-bold text-[#1D3557]" title={meta.leader}>
            {meta.leader}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 rounded-xl bg-[#FAF8F4] px-2.5 py-1.5">
        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
        <div className="min-w-0">
          <span className="block text-[9px] font-bold uppercase text-slate-400">Sede / Cobertura</span>
          <span className="block truncate font-bold text-[#1D3557]" title={meta.sede}>
            {meta.sede}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 rounded-xl bg-[#FAF8F4] px-2.5 py-1.5">
        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#1D3557]" />
        <div className="min-w-0">
          <span className="block text-[9px] font-bold uppercase text-slate-400">Grados · Eje</span>
          <span className="block truncate font-bold text-[#1D3557]" title={`${meta.grades} · ${meta.axis}`}>
            {meta.grades}
          </span>
        </div>
      </div>
    </div>
  );
}

export function getImageAnimClass(
  slideNumber: number,
  imgIdx: number,
  explicit?: ImageEntranceStyle
): string {
  if (explicit) return `img-anim-${explicit}`;
  const slideRow = IMAGE_ANIM_CYCLE[(slideNumber - 1) % IMAGE_ANIM_CYCLE.length];
  const style = slideRow[imgIdx % slideRow.length];
  return `img-anim-${style}`;
}

export function CultureSplitWidget() {
  const [selectedCulture, setSelectedCulture] = useState<'embera' | 'mestizo'>('embera');

  return (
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
  );
}

export function SedesSelectorWidget() {
  const [selectedSede, setSelectedSede] = useState<string>(SEDES_NAMED_LIST[0]);

  return (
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
      <div className="mt-2.5 grid grid-cols-1 gap-2 text-[11px] text-slate-600 sm:grid-cols-2">
        {SEDES_COVERAGE_BREAKDOWN.map((item) => (
          <div key={item.label} className="rounded-lg bg-[#FAF8F4] px-2.5 py-1.5">
            <strong className="text-[#1D3557]">{item.count} sedes:</strong>{' '}
            {item.label.replace('Sedes ', '')}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CresePillarsWidget() {
  const [selectedCrese, setSelectedCrese] = useState<number>(0);

  return (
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
  );
}

export function CentrosBaseWidget({ bullets }: { bullets: string[] }) {
  const [selectedCenterIdx, setSelectedCenterIdx] = useState<number>(0);

  return (
    <div className="mt-3 rounded-2xl border border-[#E3DDD0] bg-white p-3.5 shadow-2xs">
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {bullets.map((center, idx) => (
          <button
            key={center}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCenterIdx(idx);
            }}
            className={`flex items-start gap-2 rounded-xl px-2.5 py-2 text-left text-[11px] font-bold leading-snug transition ${
              selectedCenterIdx === idx
                ? 'bg-[#D99B26] text-[#1A202C] shadow-xs'
                : 'bg-[#FAF8F4] text-slate-700 hover:bg-[#EFECE4]'
            }`}
          >
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black/10 text-[10px]">
              {idx + 1}
            </span>
            <span>{center.replace(/[«»]/g, '')}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function GestionesList({ bullets }: { bullets: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {bullets.map((b, idx) => (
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
  );
}

interface SlideImagesGalleryProps {
  slide: PresentationSlide;
  isActive: boolean;
  compact?: boolean;
  onInspectImages: (images: SlideImage[], index: number, slideTitle: string) => void;
}

export function SlideImagesGallery({
  slide,
  isActive,
  compact = false,
  onInspectImages,
}: SlideImagesGalleryProps) {
  if (slide.images.length === 0) return null;

  return (
    <div
      className={
        compact
          ? `grid gap-3 ${slide.images.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`
          : `flex h-full items-center justify-center ${
              slide.images.length === 1
                ? ''
                : slide.images.length === 2
                  ? 'grid grid-cols-2 gap-3'
                  : 'grid grid-cols-2 gap-2.5'
            }`
      }
    >
      {slide.images.map((img, idx) => {
        const tiltClass = compact
          ? 'rotate-0'
          : slide.images.length === 1
            ? 'rotate-[-1deg] hover:rotate-0'
            : idx % 2 === 0
              ? 'rotate-[-2deg] hover:rotate-0'
              : 'rotate-[2deg] hover:rotate-0';
        const spanLast =
          !compact && slide.images.length === 3 && idx === 2 ? 'col-span-2' : '';
        const animClass = isActive
          ? getImageAnimClass(slide.slideNumber, idx, img.animation)
          : '';

        return (
          <div
            key={`${img.src}-${isActive ? 'active' : 'idle'}`}
            className={`${spanLast} ${slide.images.length === 1 || compact ? 'w-full' : ''} ${animClass}`}
            style={isActive ? { animationDelay: `${260 + idx * 170}ms` } : undefined}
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
                  compact
                    ? 'h-56 w-full sm:h-64'
                    : slide.images.length === 1
                      ? 'h-[430px] w-full'
                      : slide.images.length === 3
                        ? 'h-48 w-full'
                        : 'h-88 w-full'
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
              <p className="mt-1.5 px-1 text-[11px] font-semibold leading-snug text-slate-600">
                {img.caption}
              </p>
            </button>
          </div>
        );
      })}
    </div>
  );
}

interface DriveCinemaWidgetProps {
  videos: DriveVideo[];
  isActive: boolean;
  compact?: boolean;
  onOpenVideoTheater?: (video: DriveVideo) => void;
}

export function DriveCinemaWidget({
  videos,
  isActive,
  compact = false,
  onOpenVideoTheater,
}: DriveCinemaWidgetProps) {
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);

  const activeVideo = videos[activeVideoIdx];
  if (!activeVideo) return null;

  const selectorGrid = (
    <div
      data-allow-scroll
      className={
        compact
          ? 'grid grid-cols-2 gap-2'
          : 'col-span-5 flex flex-col justify-between gap-2 overflow-y-auto pr-1'
      }
    >
      {videos.map((v, idx) => {
        const selected = idx === activeVideoIdx;
        return (
          <button
            key={v.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveVideoIdx(idx);
            }}
            className={`flex flex-col rounded-2xl border p-2.5 text-left transition sm:p-3 ${
              selected
                ? 'border-[#C85A32] bg-gradient-to-r from-[#C85A32] to-[#A84320] text-white shadow-md'
                : 'border-[#E6DFD3] bg-white text-[#1A202C] hover:border-[#C85A32]/50'
            }`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span
                className={`truncate text-[10px] font-bold uppercase tracking-wider ${
                  selected ? 'text-amber-200' : 'text-[#0F6B4B]'
                }`}
              >
                {v.axis}
              </span>
              <Play
                className={`h-3 w-3 shrink-0 ${selected ? 'fill-white' : 'text-[#C85A32]'}`}
              />
            </div>
            <p className="mt-1 text-xs font-bold leading-snug sm:text-sm">
              {compact
                ? v.title.replace('Centro de Interés: ', '').replace('Centro de Interés de ', '')
                : v.title}
            </p>
            {!compact && (
              <p
                className={`mt-1 text-[11px] leading-snug ${
                  selected ? 'text-white/90' : 'text-slate-600'
                }`}
              >
                {v.subtitle}
              </p>
            )}
          </button>
        );
      })}
    </div>
  );

  const playerScreen = (
    <div
      className={
        compact
          ? 'flex flex-col overflow-hidden rounded-2xl border border-[#DFD7C8] bg-[#0B1524] shadow-lg'
          : 'col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#DFD7C8] bg-[#0B1524] shadow-lg'
      }
    >
      <div className={`relative bg-black ${compact ? 'aspect-video w-full' : 'flex-1'}`}>
        {isActive ? (
          <iframe
            key={activeVideo.driveFileId}
            src={activeVideo.embedUrl}
            title={activeVideo.title}
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1D3557] via-[#133D42] to-[#0F6B4B] p-5 text-center text-white">
            <Play className="h-8 w-8 text-white/80" />
            <p className="text-sm font-bold">{activeVideo.title}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 text-xs">
        <span className="min-w-0 truncate font-bold text-[#1D3557]">{activeVideo.title}</span>
        <div className="flex shrink-0 items-center gap-2">
          {onOpenVideoTheater && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenVideoTheater(activeVideo);
              }}
              className="rounded-lg bg-[#1D3557] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#142842]"
            >
              Ampliar
            </button>
          )}
          <a
            href={activeVideo.viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0F6B4B]/10 px-2.5 py-1 text-[11px] font-bold text-[#0F6B4B] hover:bg-[#0F6B4B]/20"
          >
            Abrir en Drive <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={
        compact
          ? 'mt-3 flex flex-col gap-3'
          : 'mt-4 grid flex-1 grid-cols-12 gap-5 overflow-hidden'
      }
    >
      {compact ? (
        <>
          {playerScreen}
          {selectorGrid}
          <p className="text-[11px] leading-snug text-slate-600">{activeVideo.subtitle}</p>
        </>
      ) : (
        <>
          {selectorGrid}
          {playerScreen}
        </>
      )}
    </div>
  );
}
