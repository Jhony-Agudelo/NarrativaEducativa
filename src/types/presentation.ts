export type TimelineStageId =
  | 'identidad'
  | 'fundamentos'
  | 'centros-2024-2025'
  | 'evidencias-video'
  | 'acompanamiento-gestiones'
  | 'consolidacion-2026'
  | 'centros-2026'
  | 'impacto-territorio-2026';

export type ImageEntranceStyle =
  | 'fade-rise'
  | 'spring-pop'
  | 'glide-left'
  | 'glide-right'
  | 'zoom-reveal'
  | 'flip-card';

export interface SlideImage {
  src: string;
  alt: string;
  caption: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  animation?: ImageEntranceStyle;
}

export interface DriveVideo {
  id: string;
  title: string;
  subtitle: string;
  axis:
    | 'Arte y Cultura'
    | 'Ambiente y Ciencia'
    | 'Juego y Recreación'
    | 'Memoria y Ciudadanía'
    | 'Testimonio en Sede'
    | 'Producto Final 2026'
    | 'Archivo Narrativa';
  driveFileId: string;
  viewUrl: string;
  embedUrl: string;
  slideOrigin: number;
}

export interface SlideMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface CenterMeta2026 {
  leader: string;
  sede: string;
  grades: string;
  axis: string;
}

export interface PresentationSlide {
  id: string;
  slideNumber: number;
  part: 1 | 2;
  stageId: TimelineStageId;
  yearTag: string;
  hook: string;
  question?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  metrics?: SlideMetric[];
  centerMeta?: CenterMeta2026;
  images: SlideImage[];
  videos?: DriveVideo[];
  executiveNote: string;
}

export interface HubSlideGroup {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  tabs: Array<{
    tabId: string;
    tabLabel: string;
    slideNumbers: number[];
  }>;
}
