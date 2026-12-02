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
  stage: '2026 (Activo)' | '2024–2025 (Video)' | '2025 (Innovación)';
  pillar: string;
  leaderOrDetail: string;
  videoId?: string;
  slideJump?: number;
}

export const CENTROS_MATRIX: CenterComparisonItem[] = [
  {
    name: 'Manitos Emprendedoras: Creo, Vendo y Aprendo',
    stage: '2026 (Activo)',
    pillar: 'Emprendimiento · La Betulia (0.°–5.°)',
    leaderOrDetail: 'Claudia Patricia Bañol Largo',
    slideJump: 19,
  },
  {
    name: 'Pajareando',
    stage: '2026 (Activo)',
    pillar: 'CRESE / PRAE · La Elvira (0.°–4.°)',
    leaderOrDetail: 'Paola Andrea Mejía Gil',
    slideJump: 20,
  },
  {
    name: 'Gotitas',
    stage: '2026 (Activo)',
    pillar: 'CRESE / Hídrico · La Zainera (0.°–5.°)',
    leaderOrDetail: 'Luz Marina Gálvez Álzate',
    slideJump: 22,
  },
  {
    name: 'Danzando con Nuestras Raíces',
    stage: '2026 (Activo)',
    pillar: 'Danzas · Resguardo Totumal (0.°–5.°)',
    leaderOrDetail: 'Paula Andrea Degrama Maigara',
    videoId: 'producto-danza-2026',
    slideJump: 24,
  },
  {
    name: 'Volando con Notas de Paz',
    stage: '2026 (Activo)',
    pillar: 'Banda Musical · Primaria a 11.°',
    leaderOrDetail: 'Juan Sebastián Gutiérrez Molina',
    videoId: 'volando-notas-paz',
    slideJump: 26,
  },
  {
    name: 'Chirimía Autóctona y sus Danceras',
    stage: '2026 (Activo)',
    pillar: 'Cultura Indígena · La Cascada (3.°–5.°)',
    leaderOrDetail: 'Leonidas Morales Morales',
    slideJump: 27,
  },
  {
    name: 'Mil Miradas de Colores',
    stage: '2026 (Activo)',
    pillar: 'Artes Plásticas · Simón Bolívar (0.°–9.°)',
    leaderOrDetail: 'Wilson Sucre Niaza & Sindy T. Nevaregama',
    slideJump: 28,
  },
  {
    name: 'El Juego es Nuestro',
    stage: '2026 (Activo)',
    pillar: 'Deporte · Simón Bolívar (0.°–9.°)',
    leaderOrDetail: 'Wilken Isnel & Emerson Sucre Morales',
    videoId: 'juego-es-nuestro',
    slideJump: 29,
  },
  {
    name: 'Voces Brillantes',
    stage: '2026 (Activo)',
    pillar: 'Canto y Guitarra · Primaria a 11.°',
    leaderOrDetail: 'Francia Lucía Puerta Castro',
    videoId: 'producto-voces-brillantes-2026',
    slideJump: 30,
  },
  {
    name: 'El Jardín de la Vida',
    stage: '2026 (Activo)',
    pillar: 'Huerta PRAE · Simón Bolívar (Prim.–9.°)',
    leaderOrDetail: 'Ángela Patricia Ogari González',
    videoId: 'jardin-de-la-vida',
    slideJump: 31,
  },
  {
    name: 'Dai Bedea Kurisia (Voces del Territorio)',
    stage: '2026 (Activo)',
    pillar: 'LEO y Teatro Emberá · Simón Bolívar (8.°–9.°)',
    leaderOrDetail: 'Yony Fernando Cardona Cardona',
    slideJump: 32,
  },
  {
    name: 'Hábitos de Vida Saludable',
    stage: '2026 (Activo)',
    pillar: 'CRESE y Salud · Sede Principal (6.°–11.°)',
    leaderOrDetail: 'Santiago Maya Cardona',
    slideJump: 33,
  },
  {
    name: 'Historia',
    stage: '2026 (Activo)',
    pillar: 'Memoria Histórica · Sede Principal (6.°–11.°)',
    leaderOrDetail: 'Lina Marcela García Zuleta',
    videoId: 'historia',
    slideJump: 34,
  },
  {
    name: 'Metamorfosis Verde',
    stage: '2026 (Activo)',
    pillar: 'PRAE y Mariposario · Simón Bolívar (7.°–9.°)',
    leaderOrDetail: 'Gerardo Antonio González López',
    slideJump: 35,
  },
  {
    name: 'El Club del Agua',
    stage: '2024–2025 (Video)',
    pillar: 'Ciencia Hídrica Local CRESE',
    leaderOrDetail: 'Evidencia audiovisual 2024–2025',
    videoId: 'club-del-agua',
    slideJump: 12,
  },
  {
    name: 'Robótica «Futuros Ingeniosos»',
    stage: '2025 (Innovación)',
    pillar: 'STEM y Robótica Educativa',
    leaderOrDetail: 'Ganadores convocatoria campamento',
    slideJump: 16,
  },
];

export const EXECUTIVE_ANALYSIS_INSIGHTS = [
  {
    id: 'institucionalizacion-2026',
    title: 'Institucionalización curricular en horario 2026',
    metric: '14 Centros activos',
    analysis:
      'Los Centros de Interés pasaron de iniciativa piloto (2024) a integrarse formalmente al horario académico 2026 en todas las sedes, cubriendo desde preescolar hasta 11.° con 16+ docentes líderes.',
  },
  {
    id: 'gobernanza-qsqs',
    title: 'Incidencia en PEI, SIEE, QSQS y justicia restaurativa',
    metric: '374 Est. · 7 Sedes',
    analysis:
      'El tutor Luis Carlos Palacios articuló la prueba QSQS, la resignificación del PEI, SIEE y Manual de Convivencia, el tránsito armónico, la inclusión y las escuelas de padres.',
  },
  {
    id: 'resiliencia-prioridades',
    title: 'Resiliencia ante sismo y prioridades urgentes 2027',
    metric: '10–24 Ago · Brasil',
    analysis:
      'La respuesta ante el sismo 7,4 del 10 de agosto mantuvo el PAE y guías emocionales hasta el retorno del 24 de agosto. Quedan priorizados el Asentamiento Brasil (infraestructura) y el diálogo intercultural sobre el Jai.',
  },
];
