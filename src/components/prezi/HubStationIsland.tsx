import { useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Layers, Users } from 'lucide-react';
import { ALL_SLIDES, HUB_GROUPS } from '../../data/presentationPart2';
import { SpatialNodeConfig } from '../../data/spatialLayout';
import { SlideImage } from '../../types/presentation';
import { CenterMetaBanner, SlideImagesGallery } from './SlideWidgets';

interface HubStationIslandProps {
  node: SpatialNodeConfig;
  isFocused: boolean;
  isPanorama: boolean;
  activeTabIdx: number;
  onFocusNode: (id: string) => void;
  onSelectTab: (stopId: string, tabIdx: number) => void;
  onInspectImages: (images: SlideImage[], index: number, slideTitle: string) => void;
}

export function HubStationIsland({
  node,
  isFocused,
  isPanorama,
  activeTabIdx,
  onFocusNode,
  onSelectTab,
  onInspectImages,
}: HubStationIslandProps) {
  const hub = node.hubGroupId ? HUB_GROUPS[node.hubGroupId] : undefined;
  const textScrollRef = useRef<HTMLDivElement>(null);
  const safeTabIdx = hub
    ? Math.max(0, Math.min(hub.tabs.length - 1, activeTabIdx))
    : 0;

  useEffect(() => {
    if (textScrollRef.current) {
      textScrollRef.current.scrollTop = 0;
    }
  }, [safeTabIdx, node.id]);

  if (!hub) return null;

  const activeTab = hub.tabs[safeTabIdx] ?? hub.tabs[0];
  const tabSlides = activeTab.slideNumbers
    .map((n) => ALL_SLIDES.find((s) => s.slideNumber === n))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const primarySlide = tabSlides[0];
  const combinedImages = tabSlides.flatMap((s) => s.images);
  const combinedSlideForGallery = primarySlide
    ? {
        ...primarySlide,
        title: tabSlides.map((s) => s.title).join(' / '),
        images: combinedImages,
      }
    : null;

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
      {/* Floating Top Badge */}
      <div className="mb-2.5 flex items-center justify-between px-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#061511]/90 px-3.5 py-1 text-xs font-bold text-white">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: node.accentHex }}
          />
          <span>{node.label}</span>
          <span className="text-white/40">•</span>
          <span className="text-emerald-300">{hub.badge}</span>
          {!isPanorama && (
            <>
              <span className="text-white/40">•</span>
              <span className="text-amber-300">
                Subvista {safeTabIdx + 1}/{hub.tabs.length}
              </span>
            </>
          )}
        </div>

        {!isFocused ? (
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white">
            Clic para explorar estación
          </span>
        ) : (
          <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#061511]/90 px-2 py-0.5 text-[11px] font-bold text-white">
            <button
              type="button"
              disabled={safeTabIdx <= 0}
              onClick={(e) => {
                e.stopPropagation();
                onSelectTab(node.id, safeTabIdx - 1);
              }}
              className="rounded-full p-0.5 transition hover:bg-white/15 disabled:opacity-35"
              title="Subdiapositiva anterior (←)"
              aria-label="Subdiapositiva anterior"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-1 text-emerald-300">
              {safeTabIdx + 1} / {hub.tabs.length}
            </span>
            <button
              type="button"
              disabled={safeTabIdx >= hub.tabs.length - 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelectTab(node.id, safeTabIdx + 1);
              }}
              className="rounded-full p-0.5 transition hover:bg-white/15 disabled:opacity-35"
              title="Siguiente subdiapositiva (→)"
              aria-label="Siguiente subdiapositiva"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Island Body */}
      <div
        className={`relative h-[calc(100%-36px)] w-full overflow-hidden rounded-[2.25rem] border border-white/60 bg-[#FAF7F0] text-[#1A202C] shadow-2xl ${
          isFocused
            ? 'ring-4 ring-emerald-400/55'
            : 'ring-1 ring-white/20 hover:ring-2 hover:ring-emerald-300/70'
        }`}
      >
        {isPanorama ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0B2620] via-[#10253A] to-[#081A16] p-8 text-white">
            <div className="flex items-center justify-between">
              <span
                className="flex h-24 items-center justify-center rounded-3xl px-5 text-4xl font-extrabold text-[#061713] shadow-lg"
                style={{ backgroundColor: node.accentHex }}
              >
                {hub.badge.replace('Diapositivas ', 'D.')}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xl font-bold text-emerald-200">
                <Layers className="h-5 w-5" />
                {hub.tabs.length} módulos
              </span>
            </div>

            <div>
              <p className="text-xl font-bold uppercase tracking-widest text-amber-300">
                {node.shortTitle}
              </p>
              <h3 className="mt-2 font-serif-display text-5xl font-bold leading-tight text-white">
                {hub.title}
              </h3>
              <p className="mt-3 line-clamp-2 text-2xl text-white/80">{hub.subtitle}</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xl font-semibold text-emerald-300">
              <span>{hub.tabs.map((t) => t.tabLabel.split(' · ')[1] || t.tabLabel).join(' · ')}</span>
              <span className="inline-flex items-center gap-2 shrink-0">
                Explorar <ArrowRight className="h-6 w-6" />
              </span>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col p-6">
            {/* Top Station Header + Interactive Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DFD3] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F6B4B]">
                  {hub.title} · {hub.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {hub.tabs.map((tab, idx) => {
                  const selected = idx === safeTabIdx;
                  return (
                    <button
                      key={tab.tabId}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectTab(node.id, idx);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        selected
                          ? 'bg-[#1D3557] text-white shadow'
                          : 'border border-[#DFD8CA] bg-white text-slate-700 hover:border-[#1D3557]/40'
                      }`}
                    >
                      {tab.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Content */}
            {primarySlide && combinedSlideForGallery && (
              <div className="mt-4 grid flex-1 grid-cols-12 items-center gap-6 overflow-hidden">
                <div
                  ref={textScrollRef}
                  data-allow-scroll
                  className="col-span-6 flex h-full flex-col overflow-y-auto pr-1"
                >
                  <div
                    key={activeTab.tabId}
                    className="card-fade-in flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#1D3557] px-3 py-0.5 text-xs font-bold text-white">
                          {tabSlides.length > 1
                            ? `Diapositivas ${tabSlides.map((s) => s.slideNumber).join(' y ')}`
                            : `Diapositiva ${primarySlide.slideNumber}`}
                        </span>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A32]">
                          {primarySlide.hook}
                        </span>
                      </div>

                      {primarySlide.question && (
                        <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[#0F6B4B]">
                          {primarySlide.question}
                        </p>
                      )}

                      <h2 className="mt-1.5 font-serif-display text-2xl font-bold leading-tight text-[#1D3557]">
                        {primarySlide.title}
                      </h2>

                      {primarySlide.centerMeta && (
                        <CenterMetaBanner meta={primarySlide.centerMeta} />
                      )}

                      <div className="mt-3 space-y-2 text-[13px] leading-relaxed text-slate-700">
                        {tabSlides.map((s) =>
                          s.paragraphs.map((p, pIdx) => (
                            <p key={`${s.id}-${pIdx}`}>{p}</p>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2 border-t border-[#E6DFD3] pt-2.5 text-[11px] text-slate-600">
                      <p className="leading-snug">
                        <strong className="text-[#1D3557]">Clave: </strong>
                        {tabSlides[tabSlides.length - 1].executiveNote}
                      </p>
                      {primarySlide.metrics && primarySlide.metrics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {primarySlide.metrics.map((metric) => (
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
                </div>

                <div className="col-span-6 h-full">
                  <SlideImagesGallery
                    key={activeTab.tabId}
                    slide={combinedSlideForGallery}
                    isActive={isFocused}
                    onInspectImages={onInspectImages}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
