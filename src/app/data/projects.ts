export type ProjectStatus = 'terminado' | 'en-desarrollo' | 'en-pausa';
export type ProjectType = 'web' | 'escritorio' | 'movil' | 'juegos' | 'diseno' | 'ia';
export type ProjectOrigin = 'personal' | 'académico' | 'laboral' | 'convocatoria';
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
  { value: 'ia', label: 'IA y datos' },
];

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  web: 'Web',
  escritorio: 'Escritorio',
  movil: 'Móvil',
  juegos: 'Juegos',
  diseno: 'Diseño',
  ia: 'IA y datos',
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
    id: 'polaris-codefest',
    name: 'Polaris · CODEFEST AD ASTRA',
    code: 'RAG',
    summary:
      'Sistema de recuperación híbrido (semántico + léxico) para el CODEFEST AD ASTRA 2026 de Uniandes y la Fuerza Aeroespacial Colombiana: encuentra los documentos y fragmentos más relevantes para preguntas en español, inglés y portugués.',
    problem:
      'En la Etapa 1 había que construir la base de conocimiento de un futuro asistente. A partir de unos 1.700 documentos en PDF, JSON, CSV, imágenes y mapas, el sistema debía devolver para cada pregunta los 10 fragmentos y los 3 documentos más relevantes, con trazabilidad hasta el archivo de origen. Las bases prohibían usar modelos generativos, así que todo se resolvía con encoders, búsqueda y metadata. Coordiné al equipo: definía qué íbamos a construir y cómo, teniendo en cuenta las propuestas de todos.',
    technologies: ['Python', 'FAISS', 'BGE-M3', 'BM25', 'Sentence Transformers', 'Node.js'],
    tipo: 'ia',
    status: 'terminado',
    color: 'teal',
    origen: 'convocatoria',
    anio: 2026,
    imageUrl: '',
    githubUrl: 'https://github.com/Panteve/Polaris_Codefest_Etapa_1',
    architecture: [
      { label: 'Chunking', detail: 'PDF · JSON · CSV · OCR' },
      { label: 'BGE-M3', detail: 'embeddings 1.024' },
      { label: 'FAISS + BM25', detail: 'semántico · léxico' },
      { label: 'RRF', detail: 'fusión 75 / 25' },
      { label: 'Reranker', detail: 'MMR · top 10 · top 3' },
    ],
    facts: [
      { label: 'Convocatoria', value: 'CODEFEST AD ASTRA 2026 · Etapa 1' },
      { label: 'Organizan', value: 'Uniandes · Fuerza Aeroespacial Colombiana' },
      { label: 'Corpus', value: '1.719 documentos · 381.908 fragmentos' },
      { label: 'Idiomas', value: 'Español, inglés y portugués' },
      { label: 'Equipo', value: '4 personas' },
      { label: 'Mi rol', value: 'Líder de desarrollo' },
    ],
    contentTitle: 'Cómo funciona',
    content: [
      { title: 'Preparación', text: 'Cada formato se trata distinto: los PDF se fragmentan respetando oraciones y tablas, los JSON con late chunking, cada fila de un CSV es un fragmento con sus columnas y las imágenes aportan su texto OCR.' },
      { title: 'Embeddings', text: 'BGE-M3 convierte cada fragmento y cada pregunta en un vector normalizado de 1.024 dimensiones, con el mismo criterio para los tres idiomas.' },
      { title: 'Búsqueda híbrida', text: 'FAISS trae 100 candidatos por significado y BM25 otros 100 por palabras exactas. Se combinan con Reciprocal Rank Fusion (75 % semántico, 25 % léxico).' },
      { title: 'Reordenamiento', text: 'Un cross-encoder (bge-reranker-v2-m3) puntúa cada par pregunta-fragmento, se eliminan duplicados y MMR elige 10 fragmentos variados; de ellos salen los 3 documentos.' },
    ],
    technical: [
      'Metadata en JSON Lines alineada línea a línea con el índice FAISS, para pasar de una posición del vector al doc_id, chunk_id y texto exactos.',
      'Comparamos la configuración final contra el encoder IBM Granite y contra el corpus sin solapamiento, usando un ground truth propio y las métricas nDCG@10 y F1@3.',
      'Deduplicación por chunk_id, por texto normalizado y por similitud coseno de 0,90 o más, antes de aplicar MMR (λ = 0,7).',
      'El generador verifica que el índice BM25 y FAISS correspondan a la misma metadata (conteo y hash SHA-256) antes de responder.',
      'Visor local en Node.js para comparar lado a lado los resultados de cada configuración y versión del recuperador.',
    ],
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
  'Python',
  'FAISS',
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
