import { useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, Compass, Play, Sparkles, TrendingUp } from 'lucide-react';
import {
  CENTER_VIDEO_MAP,
  CENTROS_MATRIX,
  EXECUTIVE_ANALYSIS_INSIGHTS,
  SEDES_COVERAGE_BREAKDOWN,
} from '../../data/analyticsPart1';
import { DRIVE_VIDEOS } from '../../data/presentationPart1';
import { SpatialNodeConfig } from '../../data/spatialLayout';
import { DriveVideo } from '../../types/presentation';

interface SummitAnalyticsIslandProps {
  node: SpatialNodeConfig;
  isFocused: boolean;
  isPanorama: boolean;
  onFocusNode: (id: string) => void;
  onOpenVideoTheater: (video: DriveVideo) => void;
}

export function SummitAnalyticsIsland({
  node,
  isFocused,
  isPanorama,
  onFocusNode,
  onOpenVideoTheater,
}: SummitAnalyticsIslandProps) {
  const [filterTab, setFilterTab] = useState<'Todos' | 'Con video'>('Todos');

  const filteredCentros = useMemo(() => {
    if (filterTab === 'Con video') return CENTROS_MATRIX.filter((c) => c.hasVideo);
    return CENTROS_MATRIX;
  }, [filterTab]);

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const emberaStroke = circumference * 0.7;
  const mestizoStroke = circumference * 0.3;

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
          <span>{node.label} · Balance Directivo Parte 1</span>
        </div>
        {!isFocused && (
          <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-[11px] font-bold text-emerald-200">
            Clic para entrar al Mirador
          </span>
        )}
      </div>

      <div
        className={`relative h-[calc(100%-36px)] w-full overflow-hidden rounded-[2.25rem] border border-emerald-300/35 bg-gradient-to-br from-[#FAF7F0] via-[#F7F3E9] to-[#EFF5F1] text-[#1A202C] shadow-2xl ${
          isFocused ? 'ring-4 ring-emerald-400/55' : 'ring-1 ring-white/20 hover:ring-2 hover:ring-emerald-300/70'
        }`}
      >
        {isPanorama ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0D3529] via-[#142D46] to-[#0A201A] p-10 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-2xl bg-emerald-400 px-5 py-2 text-2xl font-extrabold text-[#062018]">
                17 · MIRADOR
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-lg font-bold text-amber-300">
                Resultados y Análisis
              </span>
            </div>
            <div>
              <h3 className="font-serif-display text-5xl font-bold text-white">
                Balance Ejecutivo PTAFI 3.0 & CRESE
              </h3>
              <p className="mt-3 text-2xl text-emerald-200">
                374 estudiantes · 70% Emberá Chamí · 7 sedes · 10 centros de interés · 4 gestiones clave
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-lg font-bold text-emerald-300">
              <span>Arquitectura modular lista para Parte 2</span>
              <span>Clic para abrir gráficos interactivos →</span>
            </div>
          </div>
        ) : (
        <div className="grid h-full grid-cols-12 gap-5 p-6">
          {/* Left column: Charts + 3 Executive Takeaways */}
          <div className="col-span-5 flex flex-col justify-between gap-3">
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

              <div className="mt-3 flex items-center gap-4">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r={radius} fill="none" stroke="#EFECE4" strokeWidth="15" />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="#0F6B4B"
                      strokeWidth="15"
                      strokeDasharray={`${emberaStroke} ${circumference}`}
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="#C85A32"
                      strokeWidth="15"
                      strokeDasharray={`${mestizoStroke} ${circumference}`}
                      strokeDashoffset={-emberaStroke}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-extrabold text-[#1D3557]">374</span>
                    <span className="text-[9px] font-bold text-slate-500">NNAJ</span>
                  </div>
                </div>

                <div className="flex-1 space-y-2 text-xs">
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

            {/* Sedes Coverage Bars */}
            <div className="rounded-2xl border border-[#E4DDD0] bg-white p-4 shadow-2xs">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#1D3557]">
                Cobertura Territorial (7 Sedes)
              </p>
              <div className="mt-2.5 space-y-2.5">
                {SEDES_COVERAGE_BREAKDOWN.map((row, idx) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-[11px] font-bold text-[#1A202C]">
                      <span>{row.label}</span>
                      <span>{row.count} ({row.percentage.toFixed(1)}%)</span>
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

            {/* Key Analysis Pills */}
            <div className="space-y-1.5">
              {EXECUTIVE_ANALYSIS_INSIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E4DDD0] bg-white px-3 py-2 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1D3557]">
                    <TrendingUp className="h-3.5 w-3.5 text-[#0F6B4B]" />
                    {item.title}
                  </span>
                  <span className="shrink-0 rounded-full bg-[#0F6B4B]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#0F6B4B]">
                    {item.metric}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Centros Matrix + Direct Drive Playback + Part 2 Roadmap */}
          <div className="col-span-7 flex flex-col justify-between gap-3">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#E4DDD0] bg-white p-4 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C85A32]">
                    Ecosistema Curricular CRESE
                  </p>
                  <h4 className="text-base font-extrabold text-[#1D3557]">
                    Centros de Interés y Evidencias en Video
                  </h4>
                </div>
                <div className="flex gap-1.5">
                  {(['Todos', 'Con video'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFilterTab(t);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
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

              <div data-allow-scroll className="mt-3 flex-1 space-y-1.5 overflow-y-auto pr-1">
                {filteredCentros.map((item) => {
                  const vId = CENTER_VIDEO_MAP[item.name];
                  const video = vId ? DRIVE_VIDEOS.find((v) => v.id === vId) : undefined;
                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#F0ECE2] bg-[#FAF8F4] px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F6B4B]" />
                          <span className="truncate font-bold text-[#1D3557]">{item.name}</span>
                        </div>
                        <p className="truncate pl-5 text-[11px] text-slate-500">
                          {item.pillar} · {item.creseDimension}
                        </p>
                      </div>
                      {video ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenVideoTheater(video);
                          }}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#C85A32] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#A6421E]"
                        >
                          <Play className="h-3 w-3 fill-white" />
                          Video
                        </button>
                      ) : (
                        <span className="shrink-0 rounded-lg bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          {item.stage}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Part 2 Modular Continuation Card */}
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#1D3557] to-[#0F6B4B] px-5 py-3.5 text-white">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Parte 1 (Diapositivas 1–16)
                </div>
                <p className="mt-0.5 text-xs leading-snug text-white/90">
                  Mapa preparado de forma modular para conectar nuevas paradas y análisis en la{' '}
                  <strong>Parte 2</strong>.
                </p>
              </div>
              <Compass className="h-7 w-7 shrink-0 text-emerald-300" />
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
