export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail';
  external: boolean;
}

// Datos personales.
export const PROFILE = {
  firstName: 'Diego',
  lastName: 'Rojas',
  // TODO(diego): subir una foto vertical a /assets y poner la ruta aquí.
  photoUrl: '',
  handle: 'diego-panteve',
  // TODO(diego): confirmar el título profesional.
  role: 'Ingeniero de Software',
  city: 'Bogotá, Colombia',
  email: 'diegorojer@gmail.com',
  githubUrl: 'https://github.com/Panteve',
  linkedinUrl: 'https://linkedin.com/in/pantevedev/',
} as const satisfies {
  firstName: string;
  lastName: string;
  photoUrl: string;
  handle: string;
  role: string;
  city: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', url: PROFILE.githubUrl, icon: 'github', external: true },
  { label: 'LinkedIn', url: PROFILE.linkedinUrl, icon: 'linkedin', external: true },
  { label: 'Correo', url: `mailto:${PROFILE.email}`, icon: 'mail', external: false },
];

/** Stack que aparece en el inicio, sin porcentajes ni barras. */
export const STACK: string[] = [
  'Angular',
  'TypeScript',
  'Node.js',
  'NestJS',
  'Django',
  'PostgreSQL',
  'Java',
  'Cypress',
];

export interface TimelineItem {
  title: string;
  subtitle?: string;
  period?: string;
}

export const EDUCATION: TimelineItem[] = [
  {
    title: 'Ingeniería de Software',
    subtitle: 'Uniempresarial · Bogotá, Colombia',
    period: '2025 – actualidad',
  },
  {
    title: 'Técnico en Programación y Servicios para la Nube',
    subtitle: 'SENA',
    period: '2023 – 2024',
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    title: 'Entelgy Colombia',
    subtitle: 'Soporte a procesos de desarrollo de software',
    period: 'enero – junio 2026',
  },
  {
    title: 'DJS New World',
    subtitle: 'Temporada de ventas de diciembre',
    period: 'diciembre 2024, 2025 y 2026',
  },
  {
    title: 'RSec',
    subtitle: 'Aprendiz SENA · soporte e infraestructura',
    period: 'mayo – noviembre 2024',
  },
];

export const INTERESTS: string[] = [
  'automatización de flujos (n8n)',
  'ciberseguridad',
  'diseño de interfaces',
  'desarrollo de videojuegos (Godot)',
];

// Borrador con tono directo. TODO(diego): texto final de la bio.
export const BIO_LINES: string[] = [
  'Estudiante de Ingeniería de Software en Bogotá.',
  'Construyo cosas que uso: un POS, un juego de puntería y una app de gimnasio.',
  'Prefiero entender el problema antes de elegir el framework.',
  'Aprendo rompiendo el proyecto y arreglándolo después. Hasta ahora funciona.',
];
