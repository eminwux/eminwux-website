import { referenceById } from './references.js';
import { researchBySlug } from './research.js';

export const book = {
  id: 'redes-gnu-linux',
  path: referenceById.redusers.path,
  title: referenceById.redusers.title,
  publisher: referenceById.redusers.organization,
  year: referenceById.redusers.date,
  language: 'es',
  description: referenceById.redusers.description,
  url: referenceById.redusers.url,
};

function degreeMilestone({ degree, acronym, path, thesisAward }) {
  return {
    year: degree.year,
    en: `${degree.title.en} · ${acronym} thesis (${thesisAward.name})`,
    es: `${degree.title.es} · Trabajo final ${acronym} (${thesisAward.name})`,
    href: path,
    analytics: 'publication_click',
  };
}

export const milestones = [
  { year: 2007, en: 'Published Redes GNU/Linux', es: 'Publiqué Redes GNU/Linux', href: book.path, analytics: 'publication_click' },
  { year: 2014, en: 'Computer Engineering degree', es: 'Título de Ingeniería Informática' },
  { year: 2021, en: 'Co-founded Syndeno', es: 'Cofundé Syndeno', href: referenceById['valencia-plaza'].url },
  degreeMilestone(researchBySlug.eson),
  { year: 2022, en: 'Published the ESON Internet-Draft', es: 'Publiqué el Internet-Draft de ESON', href: referenceById.eson.url },
  { year: 2023, en: 'Executive MBA', es: 'Executive MBA' },
  { year: 2024, en: 'Contributed to Kubernetes', es: 'Contribuí a Kubernetes', href: referenceById.kubernetes.url },
  degreeMilestone(researchBySlug.kwif),
  {
    year: researchBySlug.kwif.degree.year,
    ...researchBySlug.kwif.degree.award,
    href: '/about/#education',
  },
  { year: 2025, en: 'Expanded technical documentary production', es: 'Amplié la producción de documentales técnicos', href: '/youtube/' },
  {
    year: 2026,
    en: 'Developing Kukeon and sbsh',
    es: 'Desarrollo de Kukeon y sbsh',
    href: '/projects/',
    homepage: { en: 'Developing kukeon and sbsh', es: 'Desarrollo de kukeon y sbsh' },
  },
];

export const homepage = {
  en: {
    title: 'Emiliano Spinella (eminwux) — Linux, Open Source & Unix History',
    tagline: 'Building open-source infrastructure. Telling the stories behind Unix.',
    intro: "I'm Emiliano Spinella, a computer engineer, published author and open-source developer with over 20 years in technology. I build Linux infrastructure tools and create documentaries about the history of computing.",
    projectsAction: 'Explore my projects',
    videoAction: 'Watch my documentaries',
    aboutAction: 'About me',
    recognition: 'Selected recognition',
    referencesAction: 'All references',
    projects: 'Featured open-source projects',
    videos: 'Featured documentaries',
    articles: 'Latest articles',
    articlesAction: 'All articles',
    publications: 'Publications and research',
    milestones: 'Selected milestones',
    timeline: 'Personal milestones',
    timelineAction: 'Full timeline',
    community: 'Community',
    communityIntro: 'Talk about Linux, Unix history, terminals and open-source projects on Discord.',
    contact: 'Contact and collaboration',
    contactIntro: 'Get in touch about Linux infrastructure, open-source collaboration, or documentary research.',
    contactAction: 'Get in touch',
    seeSource: 'Source',
    bookAction: 'Book details',
    publisherAction: 'Publisher page',
    academic: 'In course and examination bibliographies',
  },
  es: {
    title: 'Emiliano Spinella (eminwux) — Linux, código abierto e historia de Unix',
    tagline: 'Desarrollo infraestructura de código abierto. Cuento las historias detrás de Unix.',
    intro: 'Soy Emiliano Spinella, ingeniero informático, autor y desarrollador de código abierto con más de 20 años en tecnología. Creo herramientas de infraestructura para Linux y documentales sobre la historia de la computación.',
    projectsAction: 'Explorá mis proyectos',
    videoAction: 'Mirá mis documentales',
    aboutAction: 'Sobre mí',
    recognition: 'Referencias destacadas',
    referencesAction: 'Todas las referencias',
    projects: 'Proyectos de código abierto destacados',
    videos: 'Documentales destacados',
    articles: 'Últimos artículos',
    articlesAction: 'Todos los artículos',
    publications: 'Publicaciones e investigación',
    milestones: 'Hitos destacados',
    timeline: 'Trayectoria',
    timelineAction: 'Cronología completa',
    community: 'Comunidad',
    communityIntro: 'Charlá sobre Linux, historia de Unix, terminales y proyectos de código abierto en Discord.',
    contact: 'Contacto y colaboración',
    contactIntro: 'Escribime para conversar sobre infraestructura Linux, colaboración en código abierto o investigación para documentales.',
    contactAction: 'Ponete en contacto',
    seeSource: 'Fuente',
    bookAction: 'Sobre el libro',
    publisherAction: 'Página de la editorial',
    academic: 'En bibliografías de cursos y exámenes',
  },
};
