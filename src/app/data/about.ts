import { PROFILE } from './profile';

export type AboutFileIcon = 'typescript' | 'json' | 'env' | 'log' | 'markdown';
export type AboutViewMode = 'view' | 'code';

export type AboutLayout =
  | 'list'
  | 'timeline'
  | 'cards'
  | 'tags'
  | 'iconlist'
  | 'feature'
  | 'feature-grid'
  | 'experience';
export type AboutIcon = 'automation' | 'shield' | 'design' | 'code' | 'gamepad';

export interface AboutViewSection {
  title: string;
  meta?: string;
  text?: string;
  /** 'callout' lo muestra como cita destacada. */
  style?: 'callout';
  /** Ícono de la fila en el diseño 'iconlist'. */
  icon?: AboutIcon;
  /** Texto corto en el distintivo de color (diseños 'feature' y 'experience'). */
  badge?: string;
  /** Rol o cargo (diseño 'experience'). */
  subtitle?: string;
  /** Logros en viñetas (diseño 'experience'). */
  items?: string[];
  /** Estado que se muestra junto a la fecha (diseños 'feature'). 'active' va en verde. */
  status?: { label: string; tone: 'active' | 'done' };
  /** Lista corta que se muestra como etiquetas (ej. tecnologías). */
  tags?: string[];
}

export interface AboutViewGroup {
  title: string;
  layout?: AboutLayout;
  sections: AboutViewSection[];
}

export interface AboutHighlight {
  label: string;
  icon: 'location' | 'language' | 'status';
}

export interface AboutView {
  title: string;
  intro: string;
  /** Muestra la foto de perfil junto al título. */
  showPhoto?: boolean;
  highlights?: AboutHighlight[];
  /** Cómo se muestran las secciones principales. Por defecto, 'list'. */
  layout?: AboutLayout;
  sections: AboutViewSection[];
  groups?: AboutViewGroup[];
}

export interface AboutFile {
  id: string;
  name: string;
  folderId: string;
  icon: AboutFileIcon;
  language: string;
  defaultMode: AboutViewMode;
  code: string;
  view: AboutView;
}

export interface AboutFolder {
  id: string;
  label: string;
  files: AboutFile[];
}

/** Bloque «Ahora mismo» del panel derecho. Lo primero que busca un reclutador. */
export interface NowItem {
  label: string;
  value: string;
}

export const NOW: NowItem[] = [
  { label: 'Estado', value: 'En búsqueda de empleo' },
  { label: 'Enfoque', value: 'Desarrollo de software, QA y soporte TI' },
  { label: 'Ubicación', value: PROFILE.city },
  { label: 'Idiomas', value: 'Español nativo · Inglés B2' },
];

const FULL_NAME = `${PROFILE.firstName} ${PROFILE.lastName}`;

/** Datos rápidos que se muestran en el inicio y en el README. */
export const QUICK_FACTS: AboutHighlight[] = [
  { label: PROFILE.city, icon: 'location' },
  { label: 'Inglés B2', icon: 'language' },
  { label: 'En búsqueda de empleo', icon: 'status' },
];

/** Presentación corta del inicio. */
export const LANDING_INTRO =
  'Estudiante de Ingeniería de Software y técnico del SENA en Programación y Servicios para la Nube. Busco empleo en desarrollo de software, QA o soporte TI.';

// --- Contenido compartido ---------------------------------------------------

const INTRO =
  'Estudiante de Ingeniería de Software en Uniempresarial y técnico en Programación y Servicios para la Nube del SENA. Busco empleo en desarrollo de software.';

const RESUMEN =
  'Me gusta construir software que se use de verdad. He pasado por soporte e infraestructura, por procesos de calidad de software y por atención al cliente, y eso me enseñó a pensar en quien va a usar lo que hago.';

const EXPERIENCIA: AboutViewSection[] = [
  {
    title: 'Entelgy Colombia',
    badge: 'ENT',
    subtitle: 'Soporte a procesos de desarrollo de software',
    meta: 'ene – jun 2026',
    status: { label: '6 meses', tone: 'done' },
    text: 'Apoyé procesos de desarrollo de software con herramientas Oracle y marcos de calidad basados en CMMI: documentación técnica, trazabilidad de artefactos y seguimiento de actividades dentro de los proyectos.',
    items: [
      'Apoyé procesos de desarrollo con herramientas Oracle y marcos de calidad basados en CMMI.',
      'Elaboré documentación técnica y gestioné la trazabilidad de los artefactos del proyecto.',
      'Hice seguimiento de las actividades dentro de los proyectos de software.',
    ],
    tags: ['Oracle', 'CMMI', 'Documentación técnica'],
  },
  {
    title: 'DJS New World',
    badge: 'DJS',
    subtitle: 'Atención al cliente y ventas',
    meta: 'diciembre 2024, 2025 y 2026',
    status: { label: 'Temporada de ventas', tone: 'done' },
    text: 'Atención y asesoría a clientes minoristas y mayoristas, ventas y control de inventario en bodega.',
    items: [
      'Atendí y asesoré a clientes minoristas y mayoristas.',
      'Apoyé el control de inventario, la reposición de mercancía y la organización de la bodega.',
    ],
    tags: ['Atención al cliente', 'Ventas', 'Inventario'],
  },
  {
    title: 'RSec · Expertos en Ciberseguridad',
    badge: 'RSec',
    subtitle: 'Aprendiz SENA · soporte e infraestructura TI',
    meta: 'may – nov 2024',
    status: { label: '7 meses', tone: 'done' },
    text: 'Aprendiz SENA. Participé en la migración del directorio activo de la empresa a la nube (enrolamiento de equipos y políticas con Microsoft Intune), di soporte técnico por tickets y desarrollé un prototipo de traducción en tiempo real para llamadas usando herramientas de IA.',
    items: [
      'Participé en la migración del directorio activo de toda la empresa a la nube: enrolamiento de equipos y políticas de administración.',
      'Di soporte técnico a usuarios internos (hardware, software y red) por sistema de tickets.',
      'Desarrollé un prototipo de traducción en tiempo real durante llamadas usando herramientas de IA.',
    ],
    tags: ['Microsoft Intune', 'Soporte TI', 'IA'],
  },
];

const ESTUDIOS: AboutViewSection[] = [
  {
    title: 'Ingeniería de Software',
    badge: 'UE',
    meta: 'ene 2025 – actualidad',
    text: 'Uniempresarial · Bogotá',
    status: { label: 'En curso', tone: 'active' },
  },
  {
    title: 'Técnico en Programación y Servicios para la Nube',
    badge: 'SENA',
    meta: 'mar 2023 – jun 2024',
    text: 'SENA · etapa práctica como aprendiz en RSec',
    status: { label: 'Terminado', tone: 'done' },
  },
];

const CERTIFICACIONES: AboutViewSection[] = [
  {
    title: 'Inglés',
    badge: 'B2',
    meta: 'ago 2023',
    text: 'Cambridge · examen Linguaskill',
    status: { label: 'Certificado', tone: 'done' },
  },
  {
    title: 'Manejo de lenguaje SQL',
    badge: 'SQL',
    meta: 'feb 2024',
    text: 'MinTIC y Universidad Distrital',
    status: { label: '50 horas', tone: 'done' },
  },
];

const FORMACION: AboutViewSection[] = [...ESTUDIOS, ...CERTIFICACIONES];

const TECNOLOGIAS: AboutViewSection[] = [
  {
    title: 'Frontend',
    tags: ['Angular', 'NgRx Signal Store', 'TypeScript', 'JavaScript', 'HTML y CSS', 'Tailwind CSS', 'DaisyUI', 'Electron'],
  },
  {
    title: 'Backend',
    tags: ['Node.js', 'Express', 'NestJS', 'Python', 'Django', 'Django REST Framework'],
  },
  { title: 'Móvil y juegos', tags: ['Java', 'Kotlin', 'Android Studio', 'Godot 4 (GDScript)'] },
  { title: 'Calidad y pruebas', tags: ['Cypress', 'SonarQube'] },
  { title: 'Datos', tags: ['SQL', 'PostgreSQL', 'MongoDB', 'Prisma'] },
  { title: 'Herramientas', tags: ['Git y GitHub', 'Docker', 'Vercel', 'n8n', 'Microsoft Intune'] },
];

// --- Código que se muestra en modo «Código» --------------------------------

const README_CODE = `# ${FULL_NAME}

${INTRO}

${RESUMEN}

## Tecnologías
Angular · TypeScript · Node.js · NestJS · Python · Django · PostgreSQL · Cypress · SonarQube · Java · Kotlin

## Experiencia
- **Entelgy Colombia** (ene – jun 2026)
  Soporte a procesos de desarrollo con Oracle y CMMI.
- **DJS New World** (diciembre 2024, 2025 y 2026)
  Temporada de ventas: atención al cliente e inventario.
- **RSec** (may – nov 2024) · aprendiz SENA
  Migración del directorio activo a la nube, soporte e IA.

## Formación
- Ingeniería de Software · Uniempresarial (2025 – actualidad)
- Técnico en Programación y Servicios para la Nube · SENA
- Inglés B2 · Cambridge Linguaskill
`;

const BIO_CODE = `interface Perfil {
  nombre: string;
  rol: string;
  busca: string[];
  fortalezas: string[];
}

export const diego: Perfil = {
  nombre: '${FULL_NAME}',
  rol: 'estudiante de Ingeniería de Software',
  busca: ['desarrollo de software', 'QA', 'soporte TI'],
  fortalezas: [
    'aprendo rápido y me adapto a nuevos equipos',
    'pienso en quien va a usar lo que construyo',
    'documento y dejo trazabilidad de lo que hago',
  ],
};

// Así abordo un problema nuevo.
export function resolver(problema: Problema): Solucion {
  const contexto = entender(problema); // primero el porqué
  let solucion = construir(contexto); // después el cómo

  while (!probar(solucion)) {
    solucion = mejorar(solucion); // pruebas y revisión de código
  }

  return documentar(solucion); // para que otro lo pueda mantener
}
`;

const INTERESTS_CODE = `# intereses.env
# Lo que hago cuando no estoy en clase.

# Automatización
AUTOMATIZACION_HERRAMIENTAS="n8n, APIs, webhooks, Termux"
AUTOMATIZACION_EJEMPLO="bot que avisa en WhatsApp los cambios del repo del equipo"

# Ciberseguridad
CIBERSEGURIDAD_HERRAMIENTAS="Kali Linux, Nmap, oledump"
CIBERSEGURIDAD_EJEMPLO="informes de vulnerabilidades y análisis forense"

# Diseño de interfaces
DISENO_HERRAMIENTAS="Figma, heurísticas de Nielsen"
DISENO_EJEMPLO="auditoría de usabilidad del sitio de TransMilenio"

# Software para uso personal
PERSONAL_HERRAMIENTAS="la que mejor encaje con el problema"
PERSONAL_MOTIVO="resolver algo de mi día a día o probar algo que me dio curiosidad"

# Videojuegos
VIDEOJUEGOS_HERRAMIENTAS="Godot 4, GDScript"
VIDEOJUEGOS_EJEMPLO="juego 3D de puntería hecho en equipo"
`;

const EDUCATION_CODE = `[
  {
    "programa": "Ingeniería de Software",
    "institucion": "Uniempresarial",
    "desde": 2025,
    "estado": "en curso"
  },
  {
    "programa": "Técnico en Programación y Servicios para la Nube",
    "institucion": "SENA",
    "periodo": "2023 – 2024",
    "estado": "terminado"
  },
  {
    "certificacion": "Inglés B2",
    "entidad": "Cambridge (Linguaskill)",
    "anio": 2023
  },
  {
    "curso": "Manejo de lenguaje SQL",
    "entidad": "MinTIC y Universidad Distrital",
    "horas": 50
  }
]
`;

const EXPERIENCE_CODE = `$ git log --date=short

commit e4c1a9d  (2026-01 → 2026-06)
    Entelgy Colombia · soporte a procesos de desarrollo
    - herramientas Oracle y marcos de calidad CMMI
    - documentación técnica y trazabilidad de artefactos

commit b7d2f01  (diciembre 2024, 2025 y 2026)
    DJS New World · temporada de ventas
    - asesoría a clientes minoristas y mayoristas
    - control de inventario y bodega

commit a3c6e54  (2024-05 → 2024-11)
    RSec · aprendiz SENA, soporte e infraestructura TI
    - migración del directorio activo a la nube (Intune)
    - soporte técnico por tickets
    - prototipo de traducción en tiempo real con IA
`;

// --- Archivos ---------------------------------------------------------------

export const README_FILE: AboutFile = {
  id: 'readme',
  name: 'README.md',
  folderId: '',
  icon: 'markdown',
  language: 'Markdown',
  defaultMode: 'view',
  code: README_CODE,
  view: {
    title: FULL_NAME,
    intro: INTRO,
    showPhoto: true,
    highlights: QUICK_FACTS,
    sections: [{ title: 'En pocas palabras', text: RESUMEN, style: 'callout' }],
    groups: [
      { title: 'Tecnologías', layout: 'tags', sections: TECNOLOGIAS },
      { title: 'Experiencia', layout: 'timeline', sections: EXPERIENCIA },
      { title: 'Formación', layout: 'feature', sections: FORMACION.slice(0, 3) },
    ],
  },
};

export const ABOUT_ROOT_FILES: AboutFile[] = [README_FILE];

export const ABOUT_FOLDERS: AboutFolder[] = [
  {
    id: 'bio',
    label: 'bio',
    files: [
      {
        id: 'bio',
        name: 'bio.ts',
        folderId: 'bio',
        icon: 'typescript',
        language: 'TypeScript',
        defaultMode: 'view',
        code: BIO_CODE,
        view: {
          title: 'Cómo trabajo',
          intro: 'Lo que me importa cuando construyo algo, sea en un equipo de desarrollo, de calidad o de soporte.',
          layout: 'cards',
          sections: [
            {
              title: 'Entender antes de construir',
              meta: '01',
              text: 'Antes de elegir una tecnología quiero saber qué problema resuelvo y para quién.',
            },
            {
              title: 'Probar lo que hago',
              meta: '02',
              text: 'Pruebo y reviso el código antes de darlo por terminado.',
            },
            {
              title: 'Pensar en quien lo usa',
              meta: '03',
              text: 'El soporte técnico y la atención al cliente me enseñaron a ver el software desde el otro lado.',
            },
            {
              title: 'Dejarlo claro para otros',
              meta: '04',
              text: 'Documento y dejo trazabilidad, como aprendí trabajando con marcos de calidad CMMI en Entelgy.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'intereses',
    label: 'intereses',
    files: [
      {
        id: 'intereses',
        name: 'intereses.env',
        folderId: 'intereses',
        icon: 'env',
        language: 'dotenv',
        defaultMode: 'view',
        code: INTERESTS_CODE,
        view: {
          title: 'Intereses',
          intro: 'Lo que hago cuando no estoy en clase, con un ejemplo de cada cosa.',
          layout: 'iconlist',
          sections: [
            {
              title: 'Automatización',
              icon: 'automation',
              tags: ['n8n', 'Termux'],
              text: 'Armé un bot que avisa en el grupo de WhatsApp de mi equipo cada vez que hay cambios en nuestro repositorio. Corre en un celular viejo.',
            },
            {
              title: 'Ciberseguridad',
              icon: 'shield',
              tags: ['Kali Linux', 'Nmap'],
              text: 'Escaneo máquinas vulnerables, documento lo que encuentro con su severidad y propongo cómo protegerlas. También hago laboratorios de análisis forense.',
            },
            {
              title: 'Diseño de interfaces',
              icon: 'design',
              tags: ['Figma'],
              text: 'Evalúo la usabilidad de sitios reales con las heurísticas de Nielsen y propongo correcciones en Figma, como hice con el sitio de TransMilenio.',
            },
            {
              title: 'Software para uso personal',
              icon: 'code',
              tags: ['Cualquier stack'],
              text: 'Si algo de mi día a día se puede resolver con código, o simplemente me da curiosidad, lo construyo. Puede terminar siendo una app móvil, una web o un script: elijo la tecnología según lo que necesite.',
            },
            {
              title: 'Videojuegos',
              icon: 'gamepad',
              tags: ['Godot 4'],
              text: 'Con mi equipo hice un juego 3D de entrenamiento de puntería, publicado para jugar en el navegador.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'educacion',
    label: 'educación',
    files: [
      {
        id: 'educacion',
        name: 'educacion.json',
        folderId: 'educacion',
        icon: 'json',
        language: 'JSON',
        defaultMode: 'view',
        code: EDUCATION_CODE,
        view: {
          title: 'Formación',
          intro: 'Lo que he estudiado y las certificaciones que tengo.',
          sections: [],
          groups: [
            { title: 'Estudios', layout: 'feature', sections: ESTUDIOS },
            { title: 'Certificaciones y cursos', layout: 'feature-grid', sections: CERTIFICACIONES },
          ],
        },
      },
    ],
  },
  {
    id: 'experiencia',
    label: 'experiencia',
    files: [
      {
        id: 'experiencia',
        name: 'experiencia.log',
        folderId: 'experiencia',
        icon: 'log',
        language: 'Git log',
        defaultMode: 'view',
        code: EXPERIENCE_CODE,
        view: {
          title: 'Experiencia',
          intro: 'Dónde he trabajado y qué hice en cada lugar.',
          layout: 'experience',
          sections: EXPERIENCIA,
        },
      },
    ],
  },
];

export const ABOUT_FILES: AboutFile[] = [
  ...ABOUT_ROOT_FILES,
  ...ABOUT_FOLDERS.flatMap((folder) => folder.files),
];
