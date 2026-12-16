export type ProjectStatus = 'terminado' | 'en-desarrollo' | 'en-pausa';
export type ProjectType = 'web' | 'escritorio' | 'movil' | 'juegos' | 'diseno';
export type ProjectOrigin = 'personal' | 'académico' | 'laboral';
export type ProjectColor = 'accent' | 'orange' | 'accent-2' | 'green' | 'cyan' | 'teal';

export interface Project {
  id: string;
  name: string;
  /** Identificador corto que se muestra en la miniatura. */
  code: string;
  summary: string;
  problem: string;
  technologies: string[];
  /** Tipo principal del proyecto; se usa para el filtro "Tipo". */
  tipo: ProjectType;
  status: ProjectStatus;
  /** Color del proyecto dentro de la paleta Tokyo Night. */
  color: ProjectColor;
  /** Origen del proyecto; se muestra en el pie de la tarjeta. */
  origen: ProjectOrigin;
  /** Año de realización; se muestra en el pie de la tarjeta. */
  anio: number;
  /** Captura o GIF del proyecto. Vacío = placeholder. */
  imageUrl: string;
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  /** Capas del sistema, de la interfaz a los datos. Se dibujan como diagrama. */
  architecture?: ArchitectureNode[];
  /** Texto del botón principal cuando hay demoUrl (ej. «Jugar en itch.io»). */
  demoLabel?: string;
  /** Banner ancho para el encabezado del detalle. */
  banner?: string;
  /** Capturas del detalle; se amplían al hacer clic. */
  gallery?: ProjectShot[];
  /** Ficha técnica del detalle (motor, plataforma, equipo...). */
  facts?: ProjectFact[];
  /** Título de la sección de contenido, ej. «Modos de juego» o «Recorrido». */
  contentTitle?: string;
  /** Modos, etapas o funciones del proyecto. */
  content?: ProjectContentItem[];
  /** Detalles técnicos que vale la pena destacar. */
  technical?: string[];
}

export interface ProjectShot {
  src: string;
  caption: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectContentItem {
  title: string;
  meta?: string;
  text: string;
}

export interface ArchitectureNode {
  label: string;
  detail?: string;
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  terminado: 'terminado',
  'en-desarrollo': 'en desarrollo',
  'en-pausa': 'en pausa',
};

export interface ProjectTypeOption {
  value: ProjectType;
  label: string;
}

export const PROJECT_TYPES: ProjectTypeOption[] = [
  { value: 'web', label: 'Web' },
  { value: 'escritorio', label: 'Escritorio' },
  { value: 'movil', label: 'Móvil' },
  { value: 'juegos', label: 'Juegos' },
  { value: 'diseno', label: 'Diseño' },
];

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  web: 'Web',
  escritorio: 'Escritorio',
  movil: 'Móvil',
  juegos: 'Juegos',
  diseno: 'Diseño',
};

export const PROJECTS: Project[] = [
  {
    id: 'pos-multisucursal',
    name: 'POS multisucursal',
    code: 'POS',
    summary:
      'Punto de venta de escritorio para varias sucursales: facturación electrónica, inventario en tiempo real y ventas que no dependen de la conexión.',
    problem:
      'Varias cajas vendiendo a la vez no pueden pelearse por el mismo inventario. Y si la red se cae, la tienda no puede dejar de facturar: el sistema trabaja offline y sincroniza cuando vuelve la conexión.',
    technologies: [
      'Angular',
      'NgRx Signal Store',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Electron',
    ],
    tipo: 'escritorio',
    status: 'en-pausa',
    color: 'accent',
    // TODO(diego): confirmar origen y año.
    origen: 'personal',
    anio: 2025,
    // TODO(diego): capturas reales del POS.
    imageUrl: '',
    featured: true,
    architecture: [
      { label: 'Angular', detail: 'interfaz · Electron' },
      { label: 'NestJS', detail: 'API · Prisma' },
      { label: 'PostgreSQL', detail: 'datos' },
    ],
  },
  {
    id: 'sistema-rag',
    name: 'Sistema RAG',
    code: 'RAG',
    summary:
      'Sistema de generación aumentada por recuperación. La definición del alcance sigue en progreso.',
    // TODO(diego): completar descripción y tecnologías.
    problem: '// TODO(diego): describir el problema que resuelve el sistema RAG.',
    technologies: [],
    // TODO(diego): confirmar tipo, origen y año.
    tipo: 'web',
    status: 'en-desarrollo',
    // TODO(diego): confirmar color, origen y año.
    color: 'teal',
    origen: 'personal',
    anio: 2026,
    // TODO(diego): imagen o diagrama del sistema.
    imageUrl: '',
  },
  {
    id: 'aimlabs-godot',
    name: 'Aimlabs UE',
    code: 'AIM',
    summary:
      'Entrenador de puntería en 3D inspirado en Aim Lab, hecho en equipo en Godot: cuatro modos, tres armas y récords por modo. Se juega en el navegador.',
    problem:
      'Practicar puntería sin instalar nada. Cada modo cambia el reto (objetivos fijos, móviles, con vida o erráticos) y la puntuación premia la velocidad y la precisión: los objetivos pequeños valen más y eliminarlos rápido multiplica los puntos hasta ×2. Además de diseñar y programar, repartía las tareas del equipo de cinco y revisaba que todo encajara antes de cada entrega.',
    technologies: ['Godot', 'GDScript'],
    tipo: 'juegos',
    status: 'terminado',
    color: 'orange',
    origen: 'académico',
    anio: 2026,
    imageUrl: '/assets/proyectos/aimlabs-ue.webp',
    githubUrl: 'https://github.com/Panteve/aimlabs',
    demoUrl: 'https://panteve.itch.io/aimlabs-ue',
    demoLabel: 'Jugar en itch.io',
    banner: '/assets/proyectos/aimlabs-banner.webp',
    gallery: [
      { src: '/assets/proyectos/aimlabs-enemigos.webp', caption: 'Modo Enemigos: pistola y objetivos en movimiento' },
      { src: '/assets/proyectos/aimlabs-vida.webp', caption: 'Modo Vida: AK-47 y objetivos con barra de vida' },
      { src: '/assets/proyectos/aimlabs-seguimiento.webp', caption: 'Modo Seguimiento: minigun y un objetivo errático' },
    ],
    facts: [
      { label: 'Motor', value: 'Godot 4.7 · Jolt Physics' },
      { label: 'Plataforma', value: 'Navegador (WebGL 2)' },
      { label: 'Equipo', value: '5 personas' },
      { label: 'Contenido', value: '4 modos · 3 armas' },
      { label: 'Mi rol', value: 'Líder de desarrollo · diseño y programación' },
    ],
    contentTitle: 'Modos de juego',
    content: [
      { title: 'Normal', meta: 'Pistola', text: 'Objetivos estáticos en posiciones aleatorias. Entre más rápido les des, más puntos.' },
      { title: 'Enemigos', meta: 'Pistola', text: 'Objetivos que se mueven por un mapa de calle.' },
      { title: 'Vida', meta: 'AK-47', text: 'Enemigos en movimiento con barra de vida que necesitan varios impactos.' },
      { title: 'Seguimiento', meta: 'Minigun', text: 'Un objetivo errático que cambia de dirección todo el tiempo. Premia mantener la mira encima sin fallar.' },
    ],
    technical: [
      'Un solo HUD para las tres armas: se construye por código y escucha las señales del autoload de estadísticas.',
      'Enemigos con herencia: una escena base y variantes que solo cambian el movimiento, la vida o la puntuación.',
      'Las escenas se cargan en segundo plano, con una barra que muestra el progreso real.',
      'En Web, las partículas se precompilan en la pantalla de carga para que la primera explosión no congele el juego.',
      'Récords por modo guardados localmente y aviso de nuevo récord en partida.',
    ],
  },
  {
    id: 'casa-abandonada',
    name: 'La Casa Abandonada',
    code: 'CASA',
    summary:
      'Aventura de escape y misterio en primera persona, hecha en equipo en Godot: explorar una casa a oscuras, resolver sus retos y salir antes de que la presencia te alcance.',
    problem:
      'Camila queda atrapada en la casa de su abuela Inés, desaparecida hace diez años, y tiene que resolver los retos que ella dejó cuarto por cuarto. No hay combate: la tensión sale de la luz. La linterna tiene batería limitada y, cuando se apaga, la presencia se acerca. Además de diseñar y programar, repartía las tareas del equipo de tres y revisaba que todo encajara antes de cada entrega.',
    technologies: ['Godot', 'GDScript'],
    tipo: 'juegos',
    status: 'terminado',
    color: 'accent-2',
    origen: 'académico',
    anio: 2026,
    imageUrl: '/assets/proyectos/casa-abandonada.webp',
    githubUrl: 'https://github.com/Panteve/Casa_abandonada_videojuego',
    demoUrl: 'https://panteve.itch.io/la-casa-abandonada',
    demoLabel: 'Ver en itch.io',
    banner: '/assets/proyectos/casa-banner.webp',
    gallery: [
      { src: '/assets/proyectos/casa-cocina.webp', caption: 'Cocina: la linterna, el inventario y la batería' },
      { src: '/assets/proyectos/casa-sala.webp', caption: 'Sala: símbolos que solo se ven con la linterna apagada' },
      { src: '/assets/proyectos/casa-presencia.webp', caption: 'La presencia aparece cuando la luz se apaga' },
    ],
    facts: [
      { label: 'Motor', value: 'Godot 4.7 · Jolt Physics' },
      { label: 'Plataforma', value: 'PC (Windows)' },
      { label: 'Duración', value: '20 a 40 minutos' },
      { label: 'Equipo', value: '3 personas' },
      { label: 'Mi rol', value: 'Líder de desarrollo · diseño y programación' },
    ],
    contentTitle: 'Recorrido',
    content: [
      { title: 'Cocina', text: 'Una nota lleva al cuchillo, que sirve para forzar el gabinete donde está la llave.' },
      { title: 'Sala', text: 'Un panel de cuatro símbolos que solo se ven a oscuras; con la linterna aparecen números que dan el orden.' },
      { title: 'Pasillo', text: 'Un retrato partido en seis fragmentos escondidos por la casa, mientras un maniquí cambia de lugar cuando no lo miras.' },
      { title: 'Sótano', text: 'Los números de cada reto abren el candado del cofre con la llave maestra.' },
      { title: 'Persecución y finales', text: 'La presencia persigue a Camila hasta la salida. Afuera, la regla es no mirar atrás: de eso depende el final.' },
    ],
    technical: [
      'Linterna con batería que se gasta, se debilita y parpadea cuando queda poca; hay baterías de recarga en el mapa.',
      'La presencia: aparece en la oscuridad y, al acercarse, suben la desaturación, la viñeta y el latido.',
      'Inventario de tres casillas con objeto activo: llaves, cuchillo y fragmentos.',
      'Puertas que se abren con su llave o al completar un reto, y cuatro puzles distintos, uno por cuarto.',
      'Sonidos centralizados en un autoload: se piden por nombre y, si falta un archivo, el juego sigue sin fallar.',
    ],
  },
];

export interface TechnologyFilter {
  name: string;
  count: number;
}

/** Tecnologías principales que se ofrecen como filtros. */
const MAIN_TECHNOLOGY_NAMES = new Set([
  'Angular',
  'NestJS',
  'PostgreSQL',
  'Prisma',
  'Electron',
  'Godot',
  'Android',
  'Figma',
]);

/** Tecnologías principales presentes en los proyectos, con cuántas veces aparecen. */
export const TECHNOLOGIES: TechnologyFilter[] = PROJECTS.reduce<TechnologyFilter[]>(
  (list, project) => {
    for (const technology of project.technologies) {
      const existing = list.find((item) => item.name === technology);
      if (existing) {
        existing.count += 1;
      } else {
        list.push({ name: technology, count: 1 });
      }
    }
    return list;
  },
  [],
)
  .filter((technology) => MAIN_TECHNOLOGY_NAMES.has(technology.name))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
