export type TimelineStageId =
  | 'identidad'
  | 'fundamentos'
  | 'centros-2024-2025'
  | 'evidencias-video'
  | 'acompanamiento-gestiones';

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
  axis: 'Arte y Cultura' | 'Ambiente y Ciencia' | 'Juego y Recreación' | 'Memoria y Ciudadanía';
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

export interface PresentationSlide {
  id: string;
  slideNumber: number;
  part: number;
  stageId: TimelineStageId;
  yearTag: string;
  hook: string;
  question?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  metrics?: SlideMetric[];
  images: SlideImage[];
  videos?: DriveVideo[];
  executiveNote: string;
}

export interface TimelineStage {
  id: TimelineStageId;
  order: string;
  period: string;
  title: string;
  subtitle: string;
  color: 'emerald' | 'navy' | 'terracotta' | 'amber';
  slideRange: string;
}
