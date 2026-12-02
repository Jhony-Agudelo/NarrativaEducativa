export const SEDES_COVERAGE_BREAKDOWN = [
  {
    label: 'Sedes Unitarias (Preescolar a 5.°)',
    count: 5,
    percentage: 71.4,
    description: 'Atención multigrado rural en básica primaria con acompañamiento situado del Tutor PTAFI.',
  },
  {
    label: 'Sedes con Oferta hasta Bachillerato',
    count: 2,
    percentage: 28.6,
    description: 'Continuidad educativa desde preescolar hasta educación media en territorio.',
  },
];

export const SEDES_NAMED_LIST = [
  'Sede Principal',
  'Simón Bolívar',
  'La Cascada',
  'La Zainera',
  'La Betulia',
  'Alto Bonito',
  'La Elvira',
];

export interface CenterComparisonItem {
  name: string;
  stage: '2024 (Base)' | '2024–2025 (Video)' | '2025 (Innovación)';
  pillar: string;
  hasVideo: boolean;
  creseDimension: string;
}

export const CENTROS_MATRIX: CenterComparisonItem[] = [
  {
    name: 'Volando con Notas de Paz',
    stage: '2024–2025 (Video)',
    pillar: 'Música, banda y paz',
    hasVideo: true,
    creseDimension: 'Reconciliación y convivencia',
  },
  {
    name: 'El Juego es Nuestro',
    stage: '2024–2025 (Video)',
    pillar: 'Deporte y recreación',
    hasVideo: true,
    creseDimension: 'Socioemocional y trayectorias',
  },
  {
    name: 'El Jardín de la Vida',
    stage: '2024–2025 (Video)',
    pillar: 'Huerta y territorio',
    hasVideo: true,
    creseDimension: 'Cambio climático y ambiente',
  },
  {
    name: 'Danzando, Danzando Vamos Sumando / Danza',
    stage: '2024–2025 (Video)',
    pillar: 'Expresión corporal y cultura',
    hasVideo: true,
    creseDimension: 'Antirracista e interculturalidad',
  },
  {
    name: 'Voces Brillantes',
    stage: '2024–2025 (Video)',
    pillar: 'Oralidad y lectura',
    hasVideo: true,
    creseDimension: 'Ciudadanía y participación',
  },
  {
    name: 'El Club del Agua',
    stage: '2024–2025 (Video)',
    pillar: 'Ciencia hídrica local',
    hasVideo: true,
    creseDimension: 'Cambio climático',
  },
  {
    name: 'Historia',
    stage: '2024–2025 (Video)',
    pillar: 'Memoria y museos escolares',
    hasVideo: true,
    creseDimension: 'Pensamiento histórico y paz',
  },
  {
    name: 'Mil Miradas de Colores',
    stage: '2024 (Base)',
    pillar: 'Artes visuales y plásticas',
    hasVideo: false,
    creseDimension: 'Expresión emocional',
  },
  {
    name: 'Sumando, Sumando las Cuentas Voy Desarrollando',
    stage: '2024 (Base)',
    pillar: 'Matemática vivencial',
    hasVideo: false,
    creseDimension: 'Pensamiento lógico en contexto',
  },
  {
    name: 'Robótica «Futuros Ingeniosos»',
    stage: '2025 (Innovación)',
    pillar: 'STEM y robótica educativa',
    hasVideo: false,
    creseDimension: 'Innovación (Ganadores campamento)',
  },
];

export const CENTER_VIDEO_MAP: Record<string, string> = {
  'Volando con Notas de Paz': 'volando-notas-paz',
  'El Juego es Nuestro': 'juego-es-nuestro',
  'El Jardín de la Vida': 'jardin-de-la-vida',
  'Danzando, Danzando Vamos Sumando / Danza': 'danza',
  'Voces Brillantes': 'voces-brillantes',
  'El Club del Agua': 'club-del-agua',
  Historia: 'historia',
};

export const EXECUTIVE_ANALYSIS_INSIGHTS = [
  {
    id: 'cobertura-equidad',
    title: 'Equidad territorial en 7 sedes dispersas',
    metric: '5 de 7 sedes unitarias',
    analysis:
      'El acompañamiento situado y las rodas pedagógicas evitaron que los centros de interés se concentraran solo en la sede principal, llevando dotación y tutoría a Alto Bonito, La Betulia, La Cascada, La Elvira, La Zainera y Simón Bolívar.',
  },
  {
    id: 'pertinencia-intercultural',
    title: 'Pertinencia intercultural Emberá Chamí – Mestiza',
    metric: '70% / 30%',
    analysis:
      'La articulación entre docentes dinamizadores Emberá y docentes mestizos («cajuma») permitió que danza, cerámica, tejidos, cestería y museos históricos integraran el saber ancestral al currículo sin desconectar a los estudiantes de su identidad.',
  },
  {
    id: 'gestion-externa',
    title: 'Capacidad de apalancamiento y proyección externa',
    metric: '4 gestiones estratégicas',
    analysis:
      'Más allá del aula, la gestión del tutor ante el Ingenio Risaralda y convocatorias nacionales (Tecnologías Para Aprender, Reto CRESE y el campamento ganado de Robótica «Futuros Ingeniosos») amplió recursos y visibilidad departamental.',
  },
];
