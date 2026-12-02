import { useCallback, useEffect, useRef, useState } from 'react';
import { SLIDES_PART_1 } from '../../data/presentationPart1';
import {
  SPATIAL_STOPS,
  SpatialNodeConfig,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../../data/spatialLayout';
import { DriveVideo, SlideImage } from '../../types/presentation';
import { MobileStageCard } from './MobileStageCard';
import { PreziHud } from './PreziHud';
import { SpatialIsland } from './SpatialIsland';
import { SummitAnalyticsIsland } from './SummitAnalyticsIsland';
import { TopographicBackdrop } from './TopographicBackdrop';

interface CameraState {
  worldX: number;
  worldY: number;
  scale: number;
}

interface PreziStageProps {
  pauseKeyboard: boolean;
  onInspectImages: (images: SlideImage[], index: number, slideTitle: string) => void;
  onOpenVideoTheater: (video: DriveVideo) => void;
}

function isCompactViewport(vw: number, vh: number): boolean {
  return vw < 768 || vh < 540;
}

function computeStopCamera(
  stop: SpatialNodeConfig,
  vw: number,
  vh: number
): CameraState {
  if (isCompactViewport(vw, vh)) {
    return {
      worldX: stop.x,
      worldY: stop.y,
      scale: 0.34,
    };
  }
  const usableW = Math.max(280, vw - 48);
  const usableH = Math.max(260, vh - 142);
  const fitScale = Math.min(usableW / stop.width, usableH / stop.height);
  const scale = Math.max(0.38, Math.min(1.12, fitScale));
  return {
    worldX: stop.x,
    worldY: stop.y + 4 / scale,
    scale,
  };
}

function computePanoramaCamera(vw: number, vh: number): CameraState {
  const usableW = Math.max(280, vw - 32);
  const usableH = Math.max(260, vh - 135);
  const fitScale = Math.min(usableW / WORLD_WIDTH, usableH / WORLD_HEIGHT);
  return {
    worldX: WORLD_WIDTH / 2,
    worldY: WORLD_HEIGHT / 2,
    scale: Math.max(0.055, Math.min(0.42, fitScale)),
  };
}

function getTouchDistance(t1: React.Touch, t2: React.Touch): number {
  return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

export function PreziStage({
  pauseKeyboard,
  onInspectImages,
  onOpenVideoTheater,
}: PreziStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const [activeStopId, setActiveStopId] = useState<string | null>('diapositiva-1');
  const activeStopRef = useRef<string | null>('diapositiva-1');
  activeStopRef.current = activeStopId;

  const [isAnimating, setIsAnimating] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [camera, setCamera] = useState<CameraState>(() =>
    computeStopCamera(
      SPATIAL_STOPS[0],
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight : 800
    )
  );

  // Drag-to-pan ref state
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origWorldX: number;
    origWorldY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origWorldX: 0,
    origWorldY: 0,
    moved: false,
  });

  // Two-finger pinch-to-zoom state
  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startScale: number;
  }>({
    active: false,
    startDist: 0,
    startScale: 1,
  });

  const justDraggedRef = useRef(false);

  // Measure stage cleanly on resize
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      setViewport((prev) =>
        prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Re-fit active stop ONLY when viewport dimensions actually change
  useEffect(() => {
    setIsAnimating(false);
    const id = activeStopRef.current;
    if (id === null) {
      setCamera(computePanoramaCamera(viewport.w, viewport.h));
    } else {
      const stop = SPATIAL_STOPS.find((s) => s.id === id);
      if (stop) {
        setCamera(computeStopCamera(stop, viewport.w, viewport.h));
      }
    }
  }, [viewport.w, viewport.h]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const isCompactMode = isCompactViewport(viewport.w, viewport.h);

  const flyToStop = useCallback(
    (id: string) => {
      const stop = SPATIAL_STOPS.find((s) => s.id === id);
      if (!stop) return;
      setIsAnimating(true);
      setActiveStopId(id);
      setCamera(computeStopCamera(stop, viewport.w, viewport.h));
    },
    [viewport.w, viewport.h]
  );

  const flyToPanorama = useCallback(() => {
    setIsAnimating(true);
    setActiveStopId(null);
    setCamera(computePanoramaCamera(viewport.w, viewport.h));
  }, [viewport.w, viewport.h]);

  const handleNext = useCallback(() => {
    if (activeStopId === null) {
      flyToStop(SPATIAL_STOPS[0].id);
      return;
    }
    const idx = SPATIAL_STOPS.findIndex((s) => s.id === activeStopId);
    if (idx < SPATIAL_STOPS.length - 1) {
      flyToStop(SPATIAL_STOPS[idx + 1].id);
    } else {
      flyToPanorama();
    }
  }, [activeStopId, flyToPanorama, flyToStop]);

  const handlePrev = useCallback(() => {
    if (activeStopId === null) {
      flyToStop(SPATIAL_STOPS[SPATIAL_STOPS.length - 1].id);
      return;
    }
    const idx = SPATIAL_STOPS.findIndex((s) => s.id === activeStopId);
    if (idx > 0) {
      flyToStop(SPATIAL_STOPS[idx - 1].id);
    } else {
      flyToPanorama();
    }
  }, [activeStopId, flyToPanorama, flyToStop]);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen().catch(() => {});
    } else {
      await document.exitFullscreen().catch(() => {});
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (pauseKeyboard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '0' || e.key.toLowerCase() === 'o') {
        e.preventDefault();
        flyToPanorama();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flyToPanorama, handleNext, handlePrev, pauseKeyboard, toggleFullscreen]);

  const handleZoomStep = (factor: number) => {
    const minScale = isCompactMode ? 0.055 : 0.12;
    const nextScale = Math.max(minScale, Math.min(1.45, camera.scale * factor));
    setIsAnimating(true);
    if (!isCompactMode && nextScale < 0.36 && activeStopId !== null) {
      setActiveStopId(null);
    }
    setCamera((prev) => ({
      ...prev,
      scale: nextScale,
    }));
  };

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (pauseKeyboard) return;
    const target = e.target as HTMLElement;
    if (target.closest('[data-allow-scroll]')) return;

    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    const minScale = isCompactMode ? 0.055 : 0.12;
    const nextScale = Math.max(minScale, Math.min(1.45, camera.scale * factor));
    setIsAnimating(false);
    if (!isCompactMode && nextScale < 0.36 && activeStopId !== null) {
      setActiveStopId(null);
    }
    setCamera((prev) => ({ ...prev, scale: nextScale }));
  };

  // Pointer drag-to-pan (1 finger or mouse)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || pinchRef.current.active) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a, iframe, input, select, [data-allow-scroll]')) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origWorldX: camera.worldX,
      origWorldY: camera.worldY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || pinchRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) < 6) return;

    dragRef.current.moved = true;
    setIsAnimating(false);
    setCamera((prev) => ({
      ...prev,
      worldX: dragRef.current.origWorldX - dx / prev.scale,
      worldY: dragRef.current.origWorldY - dy / prev.scale,
    }));
  };

  const handlePointerUp = () => {
    if (dragRef.current.moved) {
      justDraggedRef.current = true;
      window.setTimeout(() => {
        justDraggedRef.current = false;
      }, 60);
    }
    dragRef.current.active = false;
  };

  // Two-finger pinch-to-zoom on mobile Panorama
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && activeStopId === null) {
      dragRef.current.active = false;
      pinchRef.current = {
        active: true,
        startDist: getTouchDistance(e.touches[0], e.touches[1]),
        startScale: camera.scale,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (pinchRef.current.active && e.touches.length === 2) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      if (pinchRef.current.startDist > 0) {
        const nextScale = Math.max(
          0.055,
          Math.min(0.85, pinchRef.current.startScale * (dist / pinchRef.current.startDist))
        );
        setIsAnimating(false);
        setCamera((prev) => ({ ...prev, scale: nextScale }));
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchRef.current.active = false;
    }
  };

  const tx = Math.round((viewport.w / 2 - camera.worldX * camera.scale) * 100) / 100;
  const ty = Math.round((viewport.h / 2 - camera.worldY * camera.scale) * 100) / 100;
  const roundedScale = Math.round(camera.scale * 10000) / 10000;
  const isPanoramaView =
    activeStopId === null || isCompactMode || camera.scale < 0.36;

  return (
    <div
      ref={stageRef}
      className="relative h-dvh w-screen overflow-hidden bg-[#061713] select-none"
    >
      <PreziHud
        activeStopId={activeStopId}
        scale={camera.scale}
        isCompactMode={isCompactMode}
        isFullscreen={isFullscreen}
        onSelectStop={flyToStop}
        onOpenPanorama={flyToPanorama}
        onPrevStop={handlePrev}
        onNextStop={handleNext}
        onZoomStep={handleZoomStep}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Interactive Touch/Mouse Layer for 2D Spatial Camera World */}
      <div
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClickCapture={(e) => {
          if (justDraggedRef.current) {
            e.stopPropagation();
            e.preventDefault();
          }
        }}
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      >
        <div
          style={{
            width: WORLD_WIDTH,
            height: WORLD_HEIGHT,
            transformOrigin: '0 0',
            transform: `translate(${tx}px, ${ty}px) scale(${roundedScale})`,
            transition: isAnimating
              ? 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
          className="relative"
        >
          <TopographicBackdrop activeStopId={activeStopId} />

          {SPATIAL_STOPS.map((node) => {
            const isFocused = !isCompactMode && activeStopId === node.id && !isPanoramaView;
            if (node.kind === 'analytics') {
              return (
                <SummitAnalyticsIsland
                  key={node.id}
                  node={node}
                  isFocused={isFocused}
                  isPanorama={isPanoramaView}
                  onFocusNode={flyToStop}
                  onOpenVideoTheater={onOpenVideoTheater}
                />
              );
            }

            const slide = SLIDES_PART_1.find((s) => s.slideNumber === node.slideNumber);
            if (!slide) return null;

            return (
              <SpatialIsland
                key={node.id}
                node={node}
                slide={slide}
                isFocused={isFocused}
                isPanorama={isPanoramaView}
                onFocusNode={flyToStop}
                onNextNode={handleNext}
                onOpenPanorama={flyToPanorama}
                onInspectImages={onInspectImages}
                onOpenVideoTheater={onOpenVideoTheater}
              />
            );
          })}
        </div>
      </div>

      {/* Responsive Mobile Focused Stage (outside touch-none layer for native scroll) */}
      {isCompactMode && activeStopId !== null && (
        <MobileStageCard
          activeStopId={activeStopId}
          onNextNode={handleNext}
          onPrevNode={handlePrev}
          onOpenPanorama={flyToPanorama}
          onInspectImages={onInspectImages}
          onOpenVideoTheater={onOpenVideoTheater}
        />
      )}
    </div>
  );
}
