import { appearances } from './appearances.js';
import { research } from './research.js';

export const referenceCategories = {
  education: { en: 'Education and academic references', es: 'Educación y referencias académicas' },
  research: { en: 'Academic research', es: 'Investigación académica' },
  media: { en: 'Media and public speaking', es: 'Medios y charlas públicas' },
  openSource: { en: 'Open-source contributions', es: 'Contribuciones de código abierto' },
  publications: { en: 'Other publications', es: 'Otras publicaciones' },
};

export const publicationKinds = {
  thesis: { en: 'Master’s thesis', es: 'Trabajo final de máster' },
  draft: { en: 'Expired Internet-Draft', es: 'Internet-Draft vencido' },
  book: { en: 'Book', es: 'Libro' },
  article: { en: 'Article', es: 'Artículo' },
};

export const researchReferences = research.map((work) => ({
  ...work,
  category: 'research',
  kind: 'thesis',
}));

export const references = [
  ...researchReferences,
  {
    id: 'utn-fra', category: 'education', featured: true, language: 'es',
    organization: 'Universidad Tecnológica Nacional — Facultad Regional Avellaneda',
    title: { en: 'Operating systems coursework', es: 'Material de Sistemas Operativos' },
    description: {
      en: 'The course material links to three videos on GNU/Linux, terminals and the Tanenbaum–Torvalds debate.',
      es: 'El material de la materia enlaza tres videos sobre GNU/Linux, la terminal y el debate entre Tanenbaum y Torvalds.',
    },
    videoIds: ['Rch039H0SL4', 'xD8p3PNhChE', 'Kqbg1xHZbuw'],
    url: 'https://github.com/upszot/UTN-FRA_SO_onBording/blob/74ea81d76799d24374ef31be14463d97a1129560/Teoria/Teoria_Centralizado.md',
  },
  {
    id: 'mexico-recursos-digitales', category: 'education', featured: false, language: 'es',
    organization: 'Colegio de Bachilleres, México',
    title: { en: 'First-semester digital resource guides', es: 'Guías de recursos digitales de primer semestre' },
    description: {
      en: 'The 2025B and 2026B guides cite the documentary Cómo Nació GNU/Linux in a unit on GNU/Linux, software freedom and hacker culture.',
      es: 'Las guías de 2025B y 2026B citan el documental Cómo Nació GNU/Linux en una unidad sobre GNU/Linux, las libertades del software y la cultura hacker.',
    },
    videoIds: ['Rch039H0SL4'],
    links: [
      { label: '2025B', url: 'https://es.scribd.com/document/938180473/1Sem-RecDig-2025B' },
      { label: '2026B', url: 'https://es.scribd.com/document/1105777173/1erSemestre-26B' },
    ],
  },
  {
    id: 'ninjascl', category: 'education', featured: false, language: 'es',
    organization: 'NinjasCL',
    title: { en: 'Operating systems course material', es: 'Material didáctico de sistemas operativos' },
    description: {
      en: 'Its introduction to operating systems embeds the BSD documentary.',
      es: 'Su introducción a los sistemas operativos incluye el documental sobre BSD.',
    },
    videoIds: ['RJYe_uRVJi4'],
    url: 'https://github.com/NinjasCL/sistemas-operativos/blob/64b403fde3939dea8c3ccb0032d22de9ac18f740/modules/introduction/pages/roles.adoc',
  },
  {
    id: 'salta', category: 'education', featured: true, language: 'es', date: '2024',
    organization: 'Gobierno de Salta, Argentina',
    title: 'Tecnicatura Superior en Soporte y Mantenimiento Informático',
    description: {
      en: 'The curriculum lists Redes GNU/Linux in its bibliography.',
      es: 'El plan de estudios incluye Redes GNU/Linux en la bibliografía.',
    },
    bookId: 'redes-gnu-linux',
    url: 'https://dges-sal.infd.edu.ar/sitio/wp-content/uploads/2024/09/Res.-049-24-TS-en-Soporte-y-Mantenimiento-Informatico.pdf#page=40',
  },
  {
    id: 'ies-6012', category: 'education', featured: false, language: 'es', date: '2023',
    organization: 'Instituto de Educación Superior 6012, Argentina',
    title: 'Redes Informáticas I',
    description: {
      en: 'The course syllabus lists Redes GNU/Linux in its bibliography.',
      es: 'El programa de la materia incluye Redes GNU/Linux en la bibliografía.',
    },
    bookId: 'redes-gnu-linux',
    url: 'https://isfdrec-sal.infd.edu.ar/sitio/wp-content/uploads/2023/06/Prof.-Ernesto-Mleziva-2023-plantilla-formato-de-programa-REDES-INFORMATICAS-I-Sistemas.pdf',
  },
  {
    id: 'conanp', category: 'education', featured: false, language: 'es', date: '2012',
    organization: 'CONANP, México',
    title: { en: 'Examination bibliography', es: 'Bibliografía del temario de concurso' },
    description: {
      en: 'The federal agency lists Redes GNU/Linux as a reference for an examination.',
      es: 'La comisión federal incluye Redes GNU/Linux entre las referencias para un examen.',
    },
    bookId: 'redes-gnu-linux',
    url: 'https://spc.conanp.gob.mx/spc_convocatorias/temarios_docs/80_Temarios%20Convocatoria%20Conanp_05-2012.pdf#page=15',
  },
  {
    id: 'vermaden', category: 'media', featured: true, language: 'en', date: '2025-06-02',
    organization: 'vermaden',
    title: 'Valuable News',
    description: {
      en: 'An independent newsletter recommends the BSD documentary.',
      es: 'El boletín independiente recomienda el documental sobre BSD.',
    },
    videoIds: ['RJYe_uRVJi4'],
    url: 'https://vermaden.wordpress.com/2025/06/02/valuable-news-2025-06-02/',
  },
  {
    id: 'computer-weekly', category: 'media', featured: false, language: 'es', date: '2015-02-04',
    organization: 'Computer Weekly',
    title: '¿Hacia dónde van las tendencias de bases de datos en Argentina?',
    description: {
      en: 'Technical commentary on big data, databases and cloud computing.',
      es: 'Comentarios técnicos sobre big data, bases de datos y computación en la nube.',
    },
    url: 'https://www.computerweekly.com/es/cronica/Hacia-donde-van-las-tendencias-de-bases-de-datos-en-Argentina',
  },
  {
    id: 'mercado', category: 'media', featured: false, language: 'es', date: '2014-07',
    organization: 'Revista Mercado',
    title: 'La inmensa revolución en la que estamos inmersos (II)',
    description: {
      en: 'Technical commentary on virtualization, disaster recovery and cloud computing.',
      es: 'Comentarios técnicos sobre virtualización, recuperación ante desastres y computación en la nube.',
    },
    url: 'https://mercado.com.ar/revista/2014-julio-na1157/la-inmensa-revolucion-en-la-que-estamos-inmersos-ii/',
  },
  {
    id: 'valencia-plaza', category: 'media', featured: false, language: 'es', date: '2021-05-26',
    organization: 'Valencia Plaza',
    title: { en: 'Coverage of Syndeno and its founders', es: 'Reportaje sobre Syndeno y sus fundadores' },
    description: {
      en: 'The article covers the startup and identifies its co-founders.',
      es: 'El artículo presenta la startup e identifica a sus cofundadores.',
    },
    url: 'https://valenciaplaza.com/valenciaplaza/syndeno-la-startup-que-pone-alalcance-de-la-pyme-la-tecnologia-que-usa-netflix',
  },
  {
    id: 'deperu-level-3-forum', category: 'media', featured: false, language: 'es', date: '2012-06',
    organization: 'DePerú',
    title: { en: 'Fourth Level 3 Technology and Business Forum', es: '4º Foro Level 3 de Tecnología y Negocios' },
    description: {
      en: 'The event programme lists Emiliano Spinella as a speaker and identifies him as Level 3’s Regional Data Center Product Manager.',
      es: 'El programa del foro incluye a Emiliano Spinella entre los oradores y lo identifica como gerente regional de Productos Data Center de Level 3.',
    },
    url: 'https://www.deperu.com/agenda/4-foro-level-3-de-tecnologia-y-negocios-n6064.html',
  },
  {
    id: 'lanzadera', category: 'media', featured: false, language: 'es',
    organization: 'Lanzadera', date: '2022-09-05',
    title: { en: 'Syndeno accelerator profile', es: 'Perfil de Syndeno en la aceleradora' },
    description: {
      en: 'The accelerator profile describes Syndeno and its company milestones.',
      es: 'El perfil de la aceleradora describe Syndeno y los hitos de la empresa.',
    },
    url: 'https://lanzadera.es/proyecto/syndeno/',
  },
  ...appearances.map(item => ({
    id: item.id, category: 'media', featured: false, language: item.language,
    organization: item.channel, date: item.audioDate || String(item.year),
    title: item.referenceTitle || item.title, description: item.description,
    url: item.audioUrl || item.youtubeUrl,
  })),
  {
    id: 'kubernetes', category: 'openSource', featured: true, language: 'en', date: '2024',
    organization: 'Kubernetes',
    title: { en: 'Contribution to Kubernetes 1.32', es: 'Contribución a Kubernetes 1.32' },
    description: {
      en: 'Pull request #126784 is credited in the Kubernetes 1.32 release notes.',
      es: 'Las notas de la versión 1.32 de Kubernetes acreditan el pull request #126784.',
    },
    url: 'https://github.com/kubernetes/kubernetes/pull/126784',
  },
  {
    id: 'eson', category: 'publications', featured: false, language: 'en', date: '2022-01-26',
    kind: 'draft',
    organization: 'IETF Datatracker',
    title: 'Event Streaming Open Network (ESON)',
    description: {
      en: 'An expired Internet-Draft by Emiliano Spinella proposing an architecture and protocol for event streaming over the internet.',
      es: 'Internet-Draft vencido de Emiliano Spinella que propone una arquitectura y un protocolo para el streaming de eventos por internet.',
    },
    url: 'https://datatracker.ietf.org/doc/draft-spinella-event-streaming-open-network/',
  },
  {
    id: 'uoc-eson-article', category: 'publications', featured: false, language: 'es', date: '2022-04-07',
    kind: 'article', organization: 'UOC · Mirada Oberta',
    title: 'Un protocolo abierto para la mensajería de eventos por Internet',
    description: {
      en: 'Emiliano Spinella explains his ESON master’s thesis and its proposal for an open network for exchanging real-time event streams.',
      es: 'Emiliano Spinella explica su trabajo final de máster sobre ESON y su propuesta de una red abierta para intercambiar flujos de eventos en tiempo real.',
    },
    url: 'https://www.uoc.edu/es/mirada-oberta/tecnologia/protocolo-abierto-mensajeria-eventos-internet',
  },
  {
    id: 'infobae-cloud-computing', category: 'publications', featured: false, language: 'es', date: '2014-04-12',
    kind: 'article', organization: 'Infobae Opinión',
    title: 'El impacto de Cloud Computing en el negocio',
    description: {
      en: 'Emiliano Spinella discusses how on-demand cloud infrastructure changes IT spending and helps businesses reach new markets.',
      es: 'Emiliano Spinella analiza cómo la infraestructura en la nube bajo demanda cambia el gasto en TI y ayuda a las empresas a llegar a nuevos mercados.',
    },
    url: 'https://opinion.infobae.com/emiliano-spinella/2014/04/12/el-impacto-de-cloud-computing-en-el-negocio/index.html',
    links: [
      {
        label: { en: 'Author archive', es: 'Archivo del autor' },
        url: 'https://opinion.infobae.com/emiliano-spinella/index.html',
      },
    ],
  },
  {
    id: 'redusers', category: 'publications', featured: false, language: 'es', date: '2007',
    kind: 'book', path: '/books/redes-gnu-linux/',
    organization: 'RedUSERS',
    title: 'Redes GNU/Linux — Manual del Administrador',
    description: {
      en: 'A Spanish-language book by Emiliano Spinella on setting up and administering GNU/Linux networks.',
      es: 'Libro en español de Emiliano Spinella sobre configuración y administración de redes GNU/Linux.',
    },
    url: 'https://www.redusers.com/noticias/publicaciones/lpcu128/',
  },
];

export const publications = references.filter(({ category }) => category === 'research' || category === 'publications');

export const referenceById = Object.fromEntries(references.map((reference) => [reference.id, reference]));

export function referenceTitle(reference, lang) {
  return typeof reference.title === 'string' ? reference.title : reference.title[lang];
}
