import { TimelineStageId } from '../types/presentation';

export const WORLD_WIDTH = 6300;
export const WORLD_HEIGHT = 4840;

export type SpatialStopKind = 'slide' | 'analytics';

export interface SpatialNodeConfig {
  id: string;
  order: number;
  kind: SpatialStopKind;
  slideNumber?: number;
  stageId: TimelineStageId | 'resultados';
  label: string;
  shortTitle: string;
  x: number;
  y: number;
  width: number;
  height: number;
  accentHex: string;
}

export const SPATIAL_STOPS: SpatialNodeConfig[] = [
  {
    id: 'diapositiva-1',
    order: 1,
    kind: 'slide',
    slideNumber: 1,
    stageId: 'identidad',
    label: '01 · Portada',
    shortTitle: 'La Fábrica de Sueños',
    x: 780,
    y: 590,
    width: 1080,
    height: 620,
    accentHex: '#34D399',
  },
  {
    id: 'diapositiva-2',
    order: 2,
    kind: 'slide',
    slideNumber: 2,
    stageId: 'identidad',
    label: '02 · Belalcázar',
    shortTitle: 'PTAFI 3.0 en El Águila',
    x: 2120,
    y: 490,
    width: 1000,
    height: 610,
    accentHex: '#34D399',
  },
  {
    id: 'diapositiva-3',
    order: 3,
    kind: 'slide',
    slideNumber: 3,
    stageId: 'identidad',
    label: '03 · Multicultural',
    shortTitle: '70% Emberá · 30% Mestizo',
    x: 3440,
    y: 600,
    width: 1020,
    height: 620,
    accentHex: '#F59E0B',
  },
  {
    id: 'diapositiva-4',
    order: 4,
    kind: 'slide',
    slideNumber: 4,
    stageId: 'identidad',
    label: '04 · 7 Sedes',
    shortTitle: '374 Est. · 32 Docentes',
    x: 4800,
    y: 500,
    width: 1020,
    height: 620,
    accentHex: '#38BDF8',
  },
  {
    id: 'diapositiva-5',
    order: 5,
    kind: 'slide',
    slideNumber: 5,
    stageId: 'fundamentos',
    label: '05 · Propósito CRESE',
    shortTitle: 'Circular 49 de 2023',
    x: 5260,
    y: 1460,
    width: 1040,
    height: 630,
    accentHex: '#60A5FA',
  },
  {
    id: 'diapositiva-6',
    order: 6,
    kind: 'slide',
    slideNumber: 6,
    stageId: 'fundamentos',
    label: '06 · Escenarios',
    shortTitle: 'Talentos y Territorio',
    x: 3920,
    y: 1570,
    width: 1020,
    height: 620,
    accentHex: '#60A5FA',
  },
  {
    id: 'diapositiva-7',
    order: 7,
    kind: 'slide',
    slideNumber: 7,
    stageId: 'centros-2024-2025',
    label: '07 · Inicio 2024',
    shortTitle: 'Participación Activa',
    x: 2580,
    y: 1460,
    width: 1000,
    height: 610,
    accentHex: '#FBBF24',
  },
  {
    id: 'diapositiva-8',
    order: 8,
    kind: 'slide',
    slideNumber: 8,
    stageId: 'centros-2024-2025',
    label: '08 · 6 Centros Base',
    shortTitle: 'Rueda de Centros 2024',
    x: 1240,
    y: 1560,
    width: 1020,
    height: 630,
    accentHex: '#FBBF24',
  },
  {
    id: 'diapositiva-9',
    order: 9,
    kind: 'slide',
    slideNumber: 9,
    stageId: 'fundamentos',
    label: '09 · Tiempo Escolar',
    shortTitle: 'Inclusión y Trayectorias',
    x: 800,
    y: 2500,
    width: 1000,
    height: 610,
    accentHex: '#60A5FA',
  },
  {
    id: 'diapositiva-10',
    order: 10,
    kind: 'slide',
    slideNumber: 10,
    stageId: 'centros-2024-2025',
    label: '10 · Expansión 2025',
    shortTitle: 'Todas las Sedes + CRESE',
    x: 2120,
    y: 2400,
    width: 1000,
    height: 610,
    accentHex: '#FBBF24',
  },
  {
    id: 'diapositiva-11',
    order: 11,
    kind: 'slide',
    slideNumber: 11,
    stageId: 'centros-2024-2025',
    label: '11 · Hito Logros',
    shortTitle: 'Balance 2024–2025',
    x: 3420,
    y: 2500,
    width: 960,
    height: 560,
    accentHex: '#F59E0B',
  },
  {
    id: 'diapositiva-12',
    order: 12,
    kind: 'slide',
    slideNumber: 12,
    stageId: 'evidencias-video',
    label: '12 · Videos (1–4)',
    shortTitle: 'Sala de Cine Drive I',
    x: 4820,
    y: 2410,
    width: 1080,
    height: 630,
    accentHex: '#FB7185',
  },
  {
    id: 'diapositiva-13',
    order: 13,
    kind: 'slide',
    slideNumber: 13,
    stageId: 'evidencias-video',
    label: '13 · Videos (5–7)',
    shortTitle: 'Sala de Cine Drive II',
    x: 5220,
    y: 3380,
    width: 1080,
    height: 630,
    accentHex: '#FB7185',
  },
  {
    id: 'diapositiva-14',
    order: 14,
    kind: 'slide',
    slideNumber: 14,
    stageId: 'acompanamiento-gestiones',
    label: '14 · Metodología',
    shortTitle: 'Aprender Haciendo',
    x: 3880,
    y: 3480,
    width: 1000,
    height: 610,
    accentHex: '#34D399',
  },
  {
    id: 'diapositiva-15',
    order: 15,
    kind: 'slide',
    slideNumber: 15,
    stageId: 'acompanamiento-gestiones',
    label: '15 · Rodas 7 Sedes',
    shortTitle: 'Docentes y Familias',
    x: 2560,
    y: 3380,
    width: 1040,
    height: 630,
    accentHex: '#34D399',
  },
  {
    id: 'diapositiva-16',
    order: 16,
    kind: 'slide',
    slideNumber: 16,
    stageId: 'acompanamiento-gestiones',
    label: '16 · Gestiones',
    shortTitle: 'Robótica y Alianzas',
    x: 1240,
    y: 3460,
    width: 1020,
    height: 620,
    accentHex: '#FBBF24',
  },
  {
    id: 'mirador-analisis',
    order: 17,
    kind: 'analytics',
    stageId: 'resultados',
    label: '17 · Mirador Ejecutivo',
    shortTitle: 'Resultados y Análisis',
    x: 3150,
    y: 4320,
    width: 1240,
    height: 680,
    accentHex: '#34D399',
  },
];

export const CONSTELLATION_LABELS = [
  { x: 2790, y: 120, title: 'ETAPA I · IDENTIDAD, TERRITORIO Y MULTICULTURALIDAD', color: '#6EE7B7' },
  { x: 3200, y: 1060, title: 'ETAPA II · PROPÓSITO PTAFI 3.0, CRESE Y NACIMIENTO 2024', color: '#93C5FD' },
  { x: 2800, y: 2010, title: 'ETAPA III · CONSOLIDACIÓN 2025 Y SALA DE VIDEOS DRIVE', color: '#FCD34D' },
  { x: 3200, y: 2970, title: 'ETAPA IV · METODOLOGÍA VIVENCIAL, RODAS Y GESTIONES', color: '#FDA4AF' },
  { x: 3150, y: 3910, title: 'CUMBRE · MIRADOR DIRECTIVO DE RESULTADOS Y ANÁLISIS', color: '#6EE7B7' },
];

/** Builds a smooth cubic bezier flight path linking all spatial stops */
export function buildFlightPathSvg(stops: SpatialNodeConfig[]): string {
  if (stops.length < 2) return '';
  let d = `M ${stops[0].x} ${stops[0].y}`;
  for (let i = 0; i < stops.length - 1; i++) {
    const curr = stops[i];
    const next = stops[i + 1];
    const dx = next.x - curr.x;
    const dy = next.y - curr.y;

    if (Math.abs(dy) > 450 && Math.abs(dx) < 600) {
      const sideOffset = curr.x > 3000 ? 480 : -480;
      d += ` C ${curr.x + sideOffset} ${curr.y + dy * 0.25}, ${next.x + sideOffset} ${next.y - dy * 0.25}, ${next.x} ${next.y}`;
    } else {
      const cx1 = curr.x + dx * 0.45;
      const cy1 = curr.y - dy * 0.15;
      const cx2 = curr.x + dx * 0.55;
      const cy2 = next.y + dy * 0.15;
      d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${next.x} ${next.y}`;
    }
  }
  return d;
}
