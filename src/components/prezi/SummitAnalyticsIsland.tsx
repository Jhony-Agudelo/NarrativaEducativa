import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Compass,
  MapPin,
  Play,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  CENTROS_MATRIX,
  EXECUTIVE_ANALYSIS_INSIGHTS,
  SEDES_COVERAGE_BREAKDOWN,
  SEDES_NAMED_LIST,
} from '../../data/analyticsPart1';
import { ALL_DRIVE_VIDEOS } from '../../data/presentationPart2';
import { SpatialNodeConfig } from '../../data/spatialLayout';
import { DriveVideo } from '../../types/presentation';

interface AnalyticsBodyProps {
  compact?: boolean;
  onOpenVideoTheater: (video: DriveVideo) => void;
  onJumpToSlide?: (slideNumber: number) => void;
}

export function AnalyticsBody({
  compact = false,
  onOpenVideoTheater,
  onJumpToSlide,
}: AnalyticsBodyProps) {
  const [filterTab, setFilterTab] = useState<'Todos' | '2026' | 'Con video'>('Todos');

  const filteredCentros = useMemo(() => {
    if (filterTab === '2026') return CENTROS_MATRIX.filter((c) => c.stage === '2026 (Activo)');
    if (filterTab === 'Con video') return CENTROS_MATRIX.filter((c) => Boolean(c.videoId));
    return CENTROS_MATRIX;
  }, [filterTab]);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const emberaStroke = circumference * 0.7;
  const mestizoStroke = circumference * 0.3;

  return (
    <div
      className={
        compact
          ? 'flex flex-col gap-4'
          : 'grid h-full grid-cols-12 gap-4'
      }
    >
      {/* Column 1: Multiculturalidad + Cobertura 7 Sedes */}
      <div className={compact ? 'flex flex-col gap-3' : 'col-span-4 flex flex-col justify-between gap-3'}>
        <div className="rounded-2xl border border-[#E4DDD0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F6B4B]">
                Composición Multicultural
              </p>
              <h4 className="text-sm font-extrabold text-[#1D3557]">
                374 Estudiantes · 32 Docentes
              </h4>
            </div>
            <span className="rounded-full bg-[#0F6B4B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F6B4B]">
              70% / 30%
            </span>
          </div>

          <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90">
                <circle cx="56" cy="56" r={radius} fill="none" stroke="#EFECE4" strokeWidth="14" />
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="#0F6B4B"
                  strokeWidth="14"
                  strokeDasharray={`${emberaStroke} ${circumference}`}
                />
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="#C85A32"
                  strokeWidth="14"
                  strokeDasharray={`${mestizoStroke} ${circumference}`}
                  strokeDashoffset={-emberaStroke}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-base font-extrabold text-[#1D3557]">374</span>
                <span className="text-[9px] font-bold text-slate-500">NNAJ</span>
              </div>
            </div>

            <div className="w-full flex-1 space-y-1.5 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1.5 font-bold text-[#0F6B4B]">
                <span>Emberá Chamí</span>
                <span>70%</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-orange-50 px-2.5 py-1.5 font-bold text-[#C85A32]">
                <span>Campesinos mestizos</span>
                <span>30%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sedes Coverage Bars + 7 Named Sedes */}
        <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-white p-4 shadow-2xs">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#1D3557]">
              Cobertura Territorial (7 Sedes + Asent. Brasil)
            </p>
            <div className="mt-2.5 space-y-2.5">
              {SEDES_COVERAGE_BREAKDOWN.map((row, idx) => (
                <div key={row.label}>
                  <div className="flex justify-between gap-2 text-[11px] font-bold text-[#1A202C]">
                    <span>{row.label}</span>
                    <span className="shrink-0">
                      {row.count} ({row.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#ECE7DC]">
                    <div
                      className={`h-full rounded-full ${
                        idx === 0 ? 'bg-[#0F6B4B]' : 'bg-[#1D3557]'
                      }`}
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-[#F0ECE2] pt-3">
            <p className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <MapPin className="h-3 w-3 text-[#C85A32]" />
              Red institucional acompañada 2024–2026
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[...SEDES_NAMED_LIST, 'Asentamiento Brasil'].map((sede) => (
                <span
                  key={sede}
                  className={`rounded-lg border px-2 py-0.5 text-[10.5px] font-semibold ${
                    sede === 'Asentamiento Brasil'
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-[#E6DFD3] bg-[#FAF8F4] text-[#1D3557]'
                  }`}
                >
                  {sede}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Column 2: 3 Full Executive Insights + 2024–2026 Summary Banner */}
      <div className={compact ? 'flex flex-col gap-3' : 'col-span-4 flex flex-col justify-between gap-2.5'}>
        <div className="flex flex-1 flex-col justify-between gap-2.5">
          {EXECUTIVE_ANALYSIS_INSIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-1 flex-col justify-center rounded-2xl border border-[#E4DDD0] bg-white p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#0F6B4B]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Análisis Directivo
                </span>
                <span className="rounded-full bg-[#1D3557]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#1D3557]">
                  {item.metric}
                </span>
              </div>
              <h4 className="mt-1 text-xs font-extrabold text-[#1D3557]">{item.title}</h4>
              <p className="mt-1 text-[11px] leading-snug text-slate-600">{item.analysis}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#1D3557] to-[#0F6B4B] px-4 py-3 text-white">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Cierre Integral 2024–2026
            </div>
            <p className="mt-0.5 text-[11px] leading-snug text-white/90">
              <strong>46 diapositivas</strong> integradas · <strong>14 videos Drive</strong> activos ·
              Proyección de mejora continua <strong>2027</strong>.
            </p>
          </div>
          <Compass className="h-6 w-6 shrink-0 text-emerald-300" />
        </div>
      </div>

      {/* Column 3: Full 2024–2026 Centros Directory */}
      <div className={compact ? 'flex flex-col gap-3' : 'col-span-4 flex flex-col overflow-hidden'}>
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4DDD0] bg-white p-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE2] pb-2.5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C85A32]">
                Directorio 2024–2026
              </p>
              <h4 className="text-sm font-extrabold text-[#1D3557]">
                Centros de Interés ({filteredCentros.length})
              </h4>
            </div>
            <div className="flex gap-1">
              {(['Todos', '2026', 'Con video'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFilterTab(t);
                  }}
                  className={`rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                    filterTab === t
                      ? 'bg-[#1D3557] text-white'
                      : 'bg-[#F4F1EA] text-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div
            data-allow-scroll
            className={`mt-2.5 space-y-1.5 ${compact ? '' : 'flex-1 overflow-y-auto pr-1'}`}
          >
            {filteredCentros.map((item) => {
              const video = item.videoId
                ? ALL_DRIVE_VIDEOS.find((v) => v.id === item.videoId)
                : undefined;
              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#F0ECE2] bg-[#FAF8F4] px-2.5 py-1.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-[#0F6B4B]" />
                      <span className="truncate text-[11px] font-bold text-[#1D3557]">
                        {item.name}
                      </span>
                    </div>
                    <p className="truncate pl-4.5 text-[10px] text-slate-500">
                      {item.pillar} · {item.leaderOrDetail}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {video && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenVideoTheater(video);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#C85A32] px-2 py-1 text-[10px] font-bold text-white transition hover:bg-[#A6421E]"
                        title="Reproducir video"
                      >
                        <Play className="h-2.5 w-2.5 fill-white" />
                      </button>
                    )}
                    {item.slideJump && onJumpToSlide && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onJumpToSlide(item.slideJump!);
                        }}
                        className="inline-flex items-center gap-0.5 rounded-lg border border-[#1D3557]/20 bg-white px-2 py-1 text-[10px] font-bold text-[#1D3557] transition hover:bg-[#1D3557] hover:text-white"
                        title={`Ir a diapositiva ${item.slideJump}`}
                      >
                        #{item.slideJump}
                        <ArrowUpRight className="h-2.5 w-2.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SummitAnalyticsIslandProps {
  node: SpatialNodeConfig;
  isFocused: boolean;
  isPanorama: boolean;
  onFocusNode: (id: string) => void;
  onOpenVideoTheater: (video: DriveVideo) => void;
  onJumpToSlide: (slideNumber: number) => void;
}

export function SummitAnalyticsIsland({
  node,
  isFocused,
  isPanorama,
  onFocusNode,
  onOpenVideoTheater,
  onJumpToSlide,
}: SummitAnalyticsIslandProps) {
  return (
    <div
      onClick={() => {
        if (!isFocused) onFocusNode(node.id);
      }}
      style={{
        left: node.x - node.width / 2,
        top: node.y - node.height / 2,
        width: node.width,
        height: node.height,
      }}
      className={`absolute ${!isFocused ? 'cursor-pointer' : ''}`}
    >
      <div className="mb-2.5 flex items-center justify-between px-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-[#061511]/90 px-4 py-1 text-xs font-bold text-emerald-200">
          <BarChart3 className="h-3.5 w-3.5 text-emerald-300" />
          <span>{node.label} · Balance Directivo 2024–2026</span>
        </div>
        {!isFocused && (
          <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-[11px] font-bold text-emerald-200">
            Clic para entrar al Mirador
          </span>
        )}
      </div>

      <div
        className={`relative h-[calc(100%-36px)] w-full overflow-hidden rounded-[2.25rem] border border-emerald-300/35 bg-gradient-to-br from-[#FAF7F0] via-[#F7F3E9] to-[#EFF5F1] text-[#1A202C] shadow-2xl ${
          isFocused
            ? 'ring-4 ring-emerald-400/55'
            : 'ring-1 ring-white/20 hover:ring-2 hover:ring-emerald-300/70'
        }`}
      >
        {isPanorama ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0D3529] via-[#142D46] to-[#0A201A] p-10 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-3xl bg-emerald-400 px-6 py-3 text-4xl font-extrabold text-[#062018]">
                31 · MIRADOR
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-2xl font-bold text-amber-300">
                Balance 2024–2026
              </span>
            </div>
            <div>
              <h3 className="font-serif-display text-5xl font-bold text-white">
                Balance Ejecutivo PTAFI 3.0 & CRESE
              </h3>
              <p className="mt-3 text-2xl text-emerald-200">
                46 diapositivas · 14 centros 2026 · 14 videos Drive · 7 sedes + Asent. Brasil
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xl font-bold text-emerald-300">
              <span>Análisis de gestión, resiliencia y metas 2027</span>
              <span>Clic para abrir tablero →</span>
            </div>
          </div>
        ) : (
          <div className="h-full p-5">
            <AnalyticsBody
              onOpenVideoTheater={onOpenVideoTheater}
              onJumpToSlide={onJumpToSlide}
            />
          </div>
        )}
      </div>
    </div>
  );
}
