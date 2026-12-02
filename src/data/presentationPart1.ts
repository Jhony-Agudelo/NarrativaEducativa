import { DriveVideo, PresentationSlide } from '../types/presentation';

export const INSTITUTION_INFO = {
  name: 'Institución Educativa El Águila',
  location: 'Vereda El Águila, Municipio de Belalcázar – Caldas',
  principal: 'Jesús Andrés Castaño Mejía',
  tutor: 'Luis Carlos Palacios Palacios',
  program: 'PTAFI 3.0 · Estrategia CRESE',
  narrativeTitle: 'La Fábrica de Sueños',
  narrativeSubtitle: 'Un viaje en la nueva aventura educativa por la Institución Educativa El Águila',
  partLabel: 'Edición Completa 2024–2026 · 46 Diapositivas',
  motto: 'Unión · Ciencia · Cultura',
  legalBasis: 'Circular 49 de 2023 · MEN',
};

export const makeDriveVideo = (
  id: string,
  title: string,
  subtitle: string,
  axis: DriveVideo['axis'],
  driveFileId: string,
  slideOrigin: number
): DriveVideo => ({
  id,
  title,
  subtitle,
  axis,
  driveFileId,
  viewUrl: `https://drive.google.com/file/d/${driveFileId}/view?usp=sharing`,
  embedUrl: `https://drive.google.com/file/d/${driveFileId}/preview`,
  slideOrigin,
});

export const DRIVE_VIDEOS_PART_1: DriveVideo[] = [
  makeDriveVideo(
    'juego-es-nuestro',
    'Centro de Interés: El Juego es Nuestro',
    'Recreación, actividad física, trabajo en equipo y uso significativo del tiempo escolar.',
    'Juego y Recreación',
    '1evU5ocEWMxvJUjrP5DPqt3VGBP8AuU1w',
    12
  ),
  makeDriveVideo(
    'jardin-de-la-vida',
    'Centro de Interés: El Jardín de la Vida',
    'Conexión con la tierra, huerta escolar, cuidado ambiental y saberes del territorio.',
    'Ambiente y Ciencia',
    '1nPSSBFUgAAO9qccpB5NXbW0rUoOQP_GJ',
    12
  ),
  makeDriveVideo(
    'voces-brillantes',
    'Centro de Interés: Voces Brillantes',
    'Expresión oral, lectura, liderazgo estudiantil y fortalecimiento socioemocional.',
    'Arte y Cultura',
    '1sWSHpWac3QmEtu8nTubM1Co4IyGhvjCM',
    12
  ),
  makeDriveVideo(
    'club-del-agua',
    'Centro de Interés: El Club del Agua',
    'Exploración científica de fuentes hídricas, conciencia climática y protección ambiental CRESE.',
    'Ambiente y Ciencia',
    '1CjiCeDwrz-vhHn-x8yP09Ghae3ITupnN',
    12
  ),
  makeDriveVideo(
    'danza',
    'Centro de Interés de Danza',
    'Identidad cultural, movimiento corporal, tradición Emberá Chamí y expresión artística.',
    'Arte y Cultura',
    '1e3OnstFDI2GW3PnNc8ICxhoRzG30PrtE',
    13
  ),
  makeDriveVideo(
    'historia',
    'Centro de Interés de Historia',
    'Pensamiento histórico, memoria comunitaria, usos, costumbres y museos escolares.',
    'Memoria y Ciudadanía',
    '1CWidKfJfNfZ-uZrColO0hj4y9F22I8Sf',
    13
  ),
  makeDriveVideo(
    'volando-notas-paz',
    'Centro de Interés: Volando con Notas de Paz',
    'Formación musical, banda estudiantil, convivencia pacífica y reconciliación.',
    'Arte y Cultura',
    '1q_S5plspYhkCNlPr0OWgbIh1j3CtkL1j',
    13
  ),
];

// Alias kept for compatibility
export const DRIVE_VIDEOS = DRIVE_VIDEOS_PART_1;

export const SLIDES_PART_1: PresentationSlide[] = [
  {
    id: 'diapositiva-1',
    slideNumber: 1,
    part: 1,
    stageId: 'identidad',
    yearTag: 'Apertura · Narrativa 2026',
    hook: 'Título de la narrativa',
    title: '«La Fábrica de Sueños, un viaje en la nueva aventura educativa por la Institución Educativa El Águila»',
    paragraphs: [
      'Presentación directiva integral del recorrido pedagógico, centros de interés, evidencias audiovisuales, acompañamiento situado y balance 2024–2026 del programa PTAFI 3.0 y la estrategia CRESE.',
    ],
    metrics: [
      { label: 'Estudiantes', value: '374', detail: 'En 7 sedes educativas' },
      { label: 'Equipo docente', value: '32', detail: 'Directivos, orientador, tutor y docentes' },
      { label: 'Horizonte', value: '2024–2026', detail: '46 diapositivas · 14 videos' },
    ],
    images: [
      {
        src: '/slides/slide-01-escudo.png',
        alt: 'Escudo oficial de la Institución Educativa El Águila',
        caption: 'Escudo institucional: Unión, Ciencia y Cultura',
        orientation: 'square',
      },
      {
        src: '/slides/slide-01-artesania.png',
        alt: 'Estudiantes Emberá Chamí presentando artesanías en cerámica, cestería y chaquira',
        caption: 'Saberes ancestrales, cerámica y tejidos de nuestros estudiantes',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'La cultura territorial y la voz estudiantil son el punto de partida del proyecto educativo.',
  },
  {
    id: 'diapositiva-2',
    slideNumber: 2,
    part: 1,
    stageId: 'identidad',
    yearTag: 'Desde 2024',
    hook: 'Mira qué interesante',
    question: '¿Sabías que la Institución Educativa cuenta con el programa PTAFI 3.0?',
    title: 'Ubicación territorial y liderazgo directivo en Belalcázar, Caldas',
    paragraphs: [
      'La Institución Educativa El Águila se encuentra ubicada en la vereda El Águila del municipio de Belalcázar – Caldas y cuenta con el Programa de Tutoría para el Aprendizaje y la Formación Integral (PTAFI 3.0) desde el año 2024.',
      'Su directivo docente es Jesús Andrés Castaño Mejía, liderando la articulación institucional entre las sedes rurales y los procesos de formación integral.',
    ],
    metrics: [
      { label: 'Municipio', value: 'Belalcázar', detail: 'Departamento de Caldas' },
      { label: 'Inicio PTAFI 3.0', value: '2024', detail: 'Implementación continua' },
    ],
    images: [
      {
        src: '/slides/slide-02-sede-escudo.png',
        alt: 'Vista de la sede educativa, escudo institucional y formación estudiantil',
        caption: 'Infraestructura rural y comunidad estudiantil en jornada escolar',
        orientation: 'square',
      },
      {
        src: '/slides/slide-02-comunidad.png',
        alt: 'Actividades comunitarias, música con guitarra y encuentros en la sede principal',
        caption: 'Encuentros pedagógicos, música y vida comunitaria en las sedes',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'El liderazgo directivo habilitó la entrada del PTAFI 3.0 como eje articulador de la gestión escolar.',
  },
  {
    id: 'diapositiva-3',
    slideNumber: 3,
    part: 1,
    stageId: 'identidad',
    yearTag: 'Identidad Cultural',
    hook: 'Un dato curioso',
    question: '¿Sabías que la Institución Educativa es multicultural?',
    title: 'Diálogo intercultural Emberá Chamí y comunidad campesina mestiza',
    paragraphs: [
      'En la Institución Educativa El Águila, el 70% de los estudiantes pertenece a la etnia Emberá Chamí y el 30% restante son campesinos mestizos.',
      'Entre su planta docente conviven docentes Emberá o dinamizadores y docentes mestizos, a quienes la comunidad indígena llama «cajuma», enriqueciendo los procesos bilingües y culturales.',
    ],
    metrics: [
      { label: 'Etnia Emberá Chamí', value: '70%', detail: 'Población estudiantil mayoritaria' },
      { label: 'Campesinos mestizos', value: '30%', detail: 'Convivencia rural intercultural' },
    ],
    images: [
      {
        src: '/slides/slide-03-multicultural.png',
        alt: 'Grupo cultural Emberá Chamí y clase de música con estudiantes rurales',
        caption: 'Expresiones culturales Emberá Chamí y formación musical campesina',
        orientation: 'landscape',
      },
      {
        src: '/slides/slide-03-encuentro.png',
        alt: 'Tutor PTAFI con niñas Emberá, reunión docente y diálogo con madres de familia',
        caption: 'Acompañamiento cercano con estudiantes, docentes y familias',
        orientation: 'portrait',
      },
    ],
    executiveNote: 'El enfoque intercultural convierte la diversidad étnica en una ventaja pedagógica de primer orden.',
  },
  {
    id: 'diapositiva-4',
    slideNumber: 4,
    part: 1,
    stageId: 'identidad',
    yearTag: 'Cobertura Institucional',
    hook: 'Mapa de sedes y talento humano',
    title: '7 sedes educativas al servicio de 374 estudiantes y 32 docentes',
    paragraphs: [
      'La institución educativa tiene 7 sedes: 5 sedes unitarias que atienden estudiantes desde preescolar hasta 5.° de primaria, y otras 2 sedes que atienden desde preescolar hasta bachillerato.',
      'Cuenta con un total de 374 estudiantes y una planta de 32 docentes, incluidos los directivos docentes, el docente orientador y el docente tutor.',
    ],
    bullets: [
      'Sede Principal',
      'Sede Simón Bolívar',
      'Sede La Cascada',
      'Sede La Zainera',
      'Sede La Betulia',
      'Sede Alto Bonito',
      'Sede La Elvira',
    ],
    metrics: [
      { label: 'Sedes totales', value: '7', detail: '5 unitarias + 2 con bachillerato' },
      { label: 'Matrícula total', value: '374', detail: 'Preescolar a 11.°' },
      { label: 'Planta docente', value: '32', detail: 'Directivos, orientador y tutor' },
    ],
    images: [
      {
        src: '/slides/slide-04-sedes.jpg',
        alt: 'Collage fotográfico de las sedes rurales: Alto Bonito, La Betulia, La Cascada, La Elvira, La Zainera y Simón Bolívar',
        caption: 'Sedes rurales integradas en la red educativa El Águila',
        orientation: 'square',
      },
    ],
    executiveNote: 'La dispersión rural de 5 sedes unitarias demanda acompañamiento situado y estrategias transversales.',
  },
  {
    id: 'diapositiva-5',
    slideNumber: 5,
    part: 1,
    stageId: 'fundamentos',
    yearTag: 'Marco Normativo · Circular 49 de 2023',
    hook: 'Imagínate esto',
    question: '¿Sabías cuál es el propósito del PTAFI 3.0 dentro de cada institución educativa?',
    title: 'Transformación curricular integral y estrategia CRESE',
    paragraphs: [
      'El PTAFI 3.0 tiene como propósito aumentar y desarrollar las oportunidades de aprendizaje de las niñas, niños, adolescentes y jóvenes (NNAJ), por medio de una transformación curricular y un fortalecimiento pedagógico integral.',
      'Incorpora arte, cultura, deporte, actividad física, ciencia, pensamiento histórico, tecnología, innovación y la estrategia de educación CRESE (educación ciudadana para la reconciliación, antirracista, socioemocional y para el cambio climático) en las prácticas pedagógicas mediante los centros de interés (Circular 49 de 2023).',
    ],
    images: [
      {
        src: '/slides/slide-05-ptafi-taller.png',
        alt: 'Jornada de planeación y trabajo colaborativo con docentes de la institución',
        caption: 'Mesas de transformación curricular con el colectivo docente',
        orientation: 'landscape',
      },
      {
        src: '/slides/slide-05-ptafi-aula.png',
        alt: 'Acompañamiento pedagógico en aula con tutor, docentes y estudiantes',
        caption: 'Articulación directa entre tutoría, práctica docente y aula',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'CRESE deja de ser un discurso aislado para integrarse en la planeación real de cada centro de interés.',
  },
  {
    id: 'diapositiva-6',
    slideNumber: 6,
    part: 1,
    stageId: 'fundamentos',
    yearTag: 'Escenarios Alternativos',
    hook: 'Increíble pero cierto',
    question: '¿Sabías que el PTAFI 3.0 nos ayuda a conocer mejor los intereses y talentos de nuestros estudiantes?',
    title: 'Escenarios alternativos de aprendizaje conectados con el territorio',
    paragraphs: [
      'A través de escenarios alternativos de aprendizaje se promueve el desarrollo integral de niños, niñas, adolescentes y jóvenes, teniendo en cuenta sus motivaciones, necesidades e intereses.',
      'Estos espacios favorecen la exploración, la investigación, el disfrute y la conexión de la escuela con el territorio, integrando diferentes conocimientos y saberes que amplían su comprensión del mundo.',
    ],
    images: [
      {
        src: '/slides/slide-06-escenarios-1.png',
        alt: 'Estudiantes escribiendo historietas y presentando el museo escolar Cuentos y Cacharros',
        caption: 'Museo «Cuentos y Cacharros»: usos, costumbres, dinero y herramientas',
        orientation: 'square',
      },
      {
        src: '/slides/slide-06-escenarios-2.png',
        alt: 'Teatro, siembra ecológica, laboratorio de portátiles y juegos tradicionales',
        caption: 'Exploración interdisciplinaria: teatro, siembra y tecnología',
        orientation: 'square',
      },
      {
        src: '/slides/slide-06-museo-grado3.png',
        alt: 'Estudiantes exponiendo el Museo de Grado 3° con objetos tradicionales y artesanías',
        caption: 'Museo de Grado 3.°: patrimonio material y memoria local',
        orientation: 'square',
      },
    ],
    executiveNote: 'El territorio rural, la historia familiar y la tecnología dialogan en aulas abiertas y vivenciales.',
  },
  {
    id: 'diapositiva-7',
    slideNumber: 7,
    part: 1,
    stageId: 'centros-2024-2025',
    yearTag: 'Implementación · 2024',
    hook: 'Participación de toda la comunidad',
    title: 'Diseño participativo de los Centros de Interés desde el año 2024',
    paragraphs: [
      'El diseño del PTAFI 3.0 resalta la importancia de la participación activa de todos los actores educativos: directivos, docentes, estudiantes, familias y la sociedad en general.',
      'Desde el año 2024 se implementaron los centros de interés partiendo de las motivaciones de los estudiantes y del talento humano docente, poniendo en marcha la formación integral como herramienta transformadora de enseñanza–aprendizaje.',
    ],
    images: [
      {
        src: '/slides/slide-07-logros-1.png',
        alt: 'Feria Manitos Emprendedoras, Día de Logros, muralismo y actividades deportivas',
        caption: 'Ferias «Manitos Emprendedoras» y «Día de Logros» con participación comunitaria',
        orientation: 'portrait',
      },
      {
        src: '/slides/slide-07-danza-tradicional.png',
        alt: 'Presentación de danza tradicional Emberá Chamí en la caseta comunitaria',
        caption: 'Danza tradicional y apropiación cultural en escena escolar',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'La oferta surge de un cruce estratégico: voz del estudiante + fortaleza real del docente.',
  },
  {
    id: 'diapositiva-8',
    slideNumber: 8,
    part: 1,
    stageId: 'centros-2024-2025',
    yearTag: 'Catálogo Inicial · 2024',
    hook: 'Centros de Interés fundacionales',
    title: 'Seis líneas iniciales de creación, arte, juego, ciencia y pensamiento lógico',
    paragraphs: [
      'La primera cohorte de centros de interés articuló la música, la danza, la educación ambiental, las artes plásticas, la recreación y el razonamiento matemático en experiencias concretas para los estudiantes.',
    ],
    bullets: [
      '«Volando con Notas de Paz»',
      '«Danzando, Danzando Vamos Sumando»',
      '«El Jardín de la Vida»',
      '«Mil Miradas de Colores»',
      '«El Juego es Nuestro»',
      '«Sumando, Sumando las Cuentas Voy Desarrollando»',
    ],
    images: [
      {
        src: '/slides/slide-08-centros-arte.png',
        alt: 'Banda musical institucional, grupo de danza y práctica deportiva en campo abierto',
        caption: 'Banda estudiantil, danza y recreación en acción',
        orientation: 'portrait',
      },
      {
        src: '/slides/slide-08-quebrada.png',
        alt: 'Estudiantes explorando una quebrada en salida pedagógica ambiental',
        caption: 'Exploración de campo y aprendizaje directo en fuentes hídricas locales',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'Cada centro conecta competencias académicas (como matemáticas y ciencias) con la expresión viva.',
  },
  {
    id: 'diapositiva-9',
    slideNumber: 9,
    part: 1,
    stageId: 'fundamentos',
    yearTag: 'Política de Tiempo Escolar',
    hook: 'Atención',
    question: '¿Sabían que con el apoyo del PTAFI 3.0 estamos construyendo un ambiente educativo más inclusivo y participativo?',
    title: 'Ampliación y uso significativo del tiempo escolar',
    paragraphs: [
      'El Gobierno Nacional fortalece estrategias de ampliación y uso significativo del tiempo escolar y de protección de las trayectorias de vida y educativas para aumentar las oportunidades de aprendizaje de los estudiantes.',
      'Esto se materializa mediante una oferta educativa diversa de formación integral que integra cultura, deporte, recreación, actividad física, artes, ciencia, programación, ciudadanía y educación para la paz.',
    ],
    images: [
      {
        src: '/slides/slide-09-inclusion.png',
        alt: 'Entrega de balones y materiales, rondas al aire libre y danza inclusiva con aros',
        caption: 'Uso significativo del tiempo escolar con deporte, arte e inclusión',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'La ampliación de oportunidades protege la permanencia escolar en contextos rurales vulnerables.',
  },
  {
    id: 'diapositiva-10',
    slideNumber: 10,
    part: 1,
    stageId: 'centros-2024-2025',
    yearTag: 'Consolidación · 2025',
    hook: 'Cobertura en todas las sedes',
    title: 'Fortalecimiento integral y proyección departamental en 2025',
    paragraphs: [
      'En el año 2025 la institución siguió fortaleciendo la formación integral de los estudiantes mediante la creación e implementación de diversos centros de interés en todas las sedes.',
      'Estos espacios potenciaron habilidades, emociones, creatividad y convivencia, alineados con los principios de la educación CRESE, logrando proyección en escenarios como los Juegos Intercolegiados de Caldas y el Concurso Departamental de Bandas.',
    ],
    images: [
      {
        src: '/slides/slide-10-consolidacion-2025.png',
        alt: 'Juegos Intercolegiados Caldas, Museo Usos y Costumbres, Concurso Departamental de Bandas, tejidos y danza',
        caption: 'Proyección 2025: Juegos Intercolegiados, Concurso de Bandas, tejidos y danza',
        orientation: 'square',
      },
    ],
    executiveNote: 'En 2025 el modelo escaló desde experiencias iniciales hacia presencia activa en las 7 sedes y eventos departamentales.',
  },
  {
    id: 'diapositiva-11',
    slideNumber: 11,
    part: 1,
    stageId: 'centros-2024-2025',
    yearTag: 'Balance 2024–2025',
    hook: 'Transición a resultados',
    title: 'Logros alcanzados en los años 2024 y 2025 en los Centros de Interés de la Institución Educativa El Águila',
    paragraphs: [
      'A continuación se presentan las evidencias audiovisuales recopiladas en territorio durante el ciclo 2024–2025: siete centros de interés que materializan el aprendizaje vivencial, la identidad cultural y la participación estudiantil.',
    ],
    metrics: [
      { label: 'Videos documentados', value: '7', detail: 'Alojados en Google Drive' },
      { label: 'Ejes CRESE', value: '4', detail: 'Arte, ambiente, juego e historia' },
      { label: 'Cobertura', value: '100%', detail: 'Presencia en las 7 sedes' },
    ],
    images: [],
    executiveNote: 'Hito de cierre del primer ciclo: paso de la planeación a evidencias verificables en campo.',
  },
  {
    id: 'diapositiva-12',
    slideNumber: 12,
    part: 1,
    stageId: 'evidencias-video',
    yearTag: 'Evidencias · Bloque 1',
    hook: 'Reproducción integrada en vivo',
    title: 'Centros de Interés 2024–2025: Juego, Naturaleza, Voz y Protección del Agua',
    paragraphs: [
      'Primer bloque de evidencias en video desde Google Drive. Selecciona cada centro para reproducir directamente la experiencia o abrirla en modo cine.',
    ],
    images: [],
    videos: DRIVE_VIDEOS_PART_1.slice(0, 4),
    executiveNote: 'Cuatro evidencias que muestran convivencia lúdica, huerta escolar, oralidad y cuidado del agua.',
  },
  {
    id: 'diapositiva-13',
    slideNumber: 13,
    part: 1,
    stageId: 'evidencias-video',
    yearTag: 'Evidencias · Bloque 2',
    hook: 'Reproducción integrada en vivo',
    title: 'Centros de Interés 2024–2025: Danza, Historia y Volando con Notas de Paz',
    paragraphs: [
      'Segundo bloque de evidencias audiovisuales enfocadas en la identidad artística, la reconstrucción histórica comunitaria y la cultura de paz a través de la música.',
    ],
    images: [],
    videos: DRIVE_VIDEOS_PART_1.slice(4, 7),
    executiveNote: 'Tres expresiones donde la identidad cultural y la convivencia pacífica cobran protagonismo.',
  },
  {
    id: 'diapositiva-14',
    slideNumber: 14,
    part: 1,
    stageId: 'acompanamiento-gestiones',
    yearTag: 'Modelo Pedagógico',
    hook: '¿Cómo aprendemos?',
    title: 'Metodología de los Centros de Interés: Experiencia vivencial «Aprender Haciendo»',
    paragraphs: [
      'La metodología de los centros de interés en la I.E. El Águila se basa en la experiencia vivencial («Aprender Haciendo»): los estudiantes aprenden explorando, creando, jugando y expresándose desde su cultura y sus emociones.',
      'El estudiante es protagonista: participa, propone y decide, reconociendo sus fortalezas en un ambiente seguro y cercano a su realidad.',
    ],
    images: [
      {
        src: '/slides/slide-14-metodologia.png',
        alt: 'Estudiantes vendiendo productos escolares, contando dinero real, tejiendo y exponiendo objetos históricos',
        caption: 'Aprendizaje vivencial: matemáticas aplicadas, tejidos, emprendimiento e historia',
        orientation: 'landscape',
      },
    ],
    executiveNote: 'El enfoque «Aprender Haciendo» vincula el currículo con habilidades prácticas para la vida rural.',
  },
  {
    id: 'diapositiva-15',
    slideNumber: 15,
    part: 1,
    stageId: 'acompanamiento-gestiones',
    yearTag: 'Acompañamiento Situado · 2024–2025',
    hook: 'Comunidad educativa articulada',
    title: 'Acompañamiento a docentes, rondas pedagógicas y vínculo escuela–familia',
    paragraphs: [
      'Desde el año 2024, la Institución Educativa El Águila fortaleció un acompañamiento situado constante por parte del Tutor PTAFI en las sedes Simón Bolívar, La Cascada, La Zainera, La Betulia, Alto Bonito, Sede Principal y La Elvira.',
      'A través de las rondas pedagógicas, docentes y tutor han trabajado colaborativamente para mejorar las prácticas y avanzar hacia una formación integral que responde al contexto y a lo socioemocional. Además, los padres de familia se han vinculado mediante actividades distintas a las tareas, integrándose como una verdadera comunidad educativa.',
    ],
    images: [
      {
        src: '/slides/slide-15-rondas-docentes.png',
        alt: 'Sesiones de trabajo colaborativo y rondas pedagógicas entre tutor y docentes en varias sedes',
        caption: 'Rondas pedagógicas y co-diseño didáctico en las 7 sedes',
        orientation: 'portrait',
      },
      {
        src: '/slides/slide-15-acompanamiento.png',
        alt: 'Acompañamiento en aula con estudiantes de primaria, murales y trabajo en equipo',
        caption: 'Acompañamiento situado en aula y fortalecimiento socioemocional',
        orientation: 'portrait',
      },
    ],
    executiveNote: 'La presencia sistemática en las 7 sedes garantiza equidad pedagógica entre la sede principal y las unitarias.',
  },
  {
    id: 'diapositiva-16',
    slideNumber: 16,
    part: 1,
    stageId: 'acompanamiento-gestiones',
    yearTag: 'Gestión Externa e Innovación',
    hook: 'Resultados de gestión',
    title: 'Gestiones realizadas por el docente tutor: alianzas y convocatorias ganadas',
    paragraphs: [
      'El trabajo de articulación interinstitucional permitió apalancar recursos materiales, formación tecnológica y reconocimientos para los estudiantes:',
    ],
    bullets: [
      'Gestión de implementos deportivos y juegos tradicionales ante el Ingenio Risaralda.',
      'Participación en la convocatoria Laboratorio de Innovación Educativa – Tecnologías Para Aprender.',
      'Participación activa en el Reto CRESE.',
      'Ganadores de la convocatoria para asistir al campamento con el centro de interés de robótica «Futuros Ingeniosos».',
    ],
    metrics: [
      { label: 'Alianzas y convocatorias', value: '4', detail: 'Deporte, TIC, CRESE y Robótica' },
      { label: 'Hito destacado', value: 'Ganadores', detail: 'Campamento de Robótica «Futuros Ingeniosos»' },
    ],
    images: [
      {
        src: '/slides/slide-16-gestiones.png',
        alt: 'Entrega de implementos deportivos, juegos didácticos, pinturas y foto grupal estudiantil',
        caption: 'Dotación de materiales deportivos, artísticos y lúdicos para las sedes',
        orientation: 'square',
      },
    ],
    executiveNote: 'Cierre del ciclo 2024–2025 con impacto tangible en dotación, innovación tecnológica y logros competitivos.',
  },
];
