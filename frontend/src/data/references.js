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
  conference: { en: 'Conference appearance', es: 'Participación en conferencia' },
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
    id: 'bitacora-bsd', category: 'education', language: 'es',
    organization: 'Bitácora · santiagoencodigo',
    title: { en: 'BSD in Foundations of Software Engineering', es: 'BSD en Fundamentos de Ingeniería de Software' },
    description: {
      en: 'This independent study guide recommends the BSD documentary as supplementary viewing in its operating systems section.',
      es: 'Esta guía de estudio independiente recomienda el documental sobre BSD como material complementario en su sección de sistemas operativos.',
    },
    videoIds: ['RJYe_uRVJi4'],
    url: 'https://github.com/santiagoencodigo/bitacora/blob/9ef37166fb4b27b731bc5341910cbc37f6bcc3aa/projects/06-fundamentos-ingenieria-software/README.md',
    relatedLinks: [
      { label: { en: 'BSD documentary', es: 'Documental sobre BSD' }, path: '/video/RJYe_uRVJi4/', localized: false },
    ],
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
    id: 'ipn-network-infrastructure', category: 'education', language: 'es', date: '2008',
    organization: 'Instituto Politécnico Nacional, México',
    title: 'Planificación e implementación de la infraestructura y servicios de red con Windows Server 2003 y Red Hat Enterprise 5 en la empresa Authorizador S.A.',
    description: {
      en: 'The engineering capstone by Gustavo Alberto Torres Beltrán and José Homero Valdovinos Toledo cites Redes GNU/Linux — Manual del Administrador by Emiliano Francisco Spinella in its bibliography (printed page 180).',
      es: 'El proyecto terminal de ingeniería de Gustavo Alberto Torres Beltrán y José Homero Valdovinos Toledo cita Redes GNU/Linux — Manual del Administrador, de Emiliano Francisco Spinella, en su bibliografía (página impresa 180).',
    },
    bookId: 'redes-gnu-linux',
    url: 'https://tesis.ipn.mx/bitstream/handle/123456789/5440/PLANIFICACIONEIMPLEM.pdf?sequence=1#page=184',
    relatedLinks: [
      { label: 'Redes GNU/Linux', path: '/books/redes-gnu-linux/' },
    ],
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
    id: 'milanga-electronica', category: 'media', kind: 'article', language: 'es', date: '2025-06-05',
    organization: 'La Milanga Electrónica',
    title: 'Las 5 cosas de Junio',
    author: 'Javierinsitu',
    description: {
      en: 'The independent technology blog recommends the eminwux YouTube channel for its engaging coverage of the history of Linux, Unix, BSD and GNU.',
      es: 'El blog independiente de tecnología recomienda el canal de YouTube de eminwux por su forma entretenida de contar la historia de Linux, Unix, BSD y GNU.',
    },
    url: 'https://milangaelectronica.com.ar/posts/174-5-cosas-junio/',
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
    id: 'telam-internet-of-things', category: 'media', language: 'es', date: '2013-10',
    organization: 'Rosario3 · La Gaceta',
    title: { en: 'The emerging Internet of Things', es: 'El surgimiento de la internet de las cosas' },
    description: {
      en: 'Both outlets quote Emiliano Spinella, then a regional product manager at Level 3, on MQTT, embedded devices and the emerging Internet of Things. La Gaceta attributes the reporting to Télam.',
      es: 'Ambos medios citan a Emiliano Spinella, entonces gerente regional de productos de Level 3, sobre MQTT, los dispositivos embebidos y el surgimiento de la internet de las cosas. La Gaceta atribuye la información a Télam.',
    },
    links: [
      {
        label: { en: 'Rosario3 (15 October 2013)', es: 'Rosario3 (15 de octubre de 2013)' },
        url: 'https://www.rosario3.com/noticias/Hiperconectados-cada-persona-podria-contar-son-siete-dispositivos-20131015-0017.html',
      },
      {
        label: { en: 'La Gaceta (16 October 2013)', es: 'La Gaceta (16 de octubre de 2013)' },
        url: 'https://www.lagaceta.com.ar/nota/564174/tecnologia/internet-cosas-se-acerca-revolucion-lo-cotidiano.html',
      },
    ],
  },
  {
    id: 'produ-level-3-forum', category: 'media', kind: 'conference', language: 'es', date: '2014-09-16',
    organization: 'PRODU',
    title: { en: 'Seventh Level 3 Technology and Business Forum', es: '7º Foro Level 3 de Tecnología y Negocios' },
    description: {
      en: 'PRODU names Emiliano Spinella among the speakers at the Buenos Aires forum on Software-Defined Everything.',
      es: 'PRODU incluye a Emiliano Spinella entre los oradores del foro de Buenos Aires dedicado a Software-Defined Everything.',
    },
    url: 'https://www.produ.com/tecnologia/noticias/inicia-foro-de-tecnologia-y-negocios-de-level-3/',
    relatedLinks: [
      { label: { en: 'SDDC conference recording', es: 'Grabación de la charla sobre SDDC' }, path: '/talks/#sddc' },
    ],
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
      en: 'Pull request #126784 is credited in the Kubernetes 1.32 release notes. In September 2024, PR #127062 clarified the service account private-key flag and the warning about enabling the legacy controller.',
      es: 'Las notas de la versión 1.32 de Kubernetes acreditan el pull request #126784. En septiembre de 2024, el PR #127062 aclaró la opción de clave privada para cuentas de servicio y la advertencia sobre la activación del controlador heredado.',
    },
    url: 'https://github.com/kubernetes/kubernetes/pull/126784',
    links: [
      { label: 'PR #127062', url: 'https://github.com/kubernetes/kubernetes/pull/127062' },
    ],
  },
  {
    id: 'spiffe-helper-jwt-svid', category: 'openSource', language: 'en', date: '2024-11',
    organization: 'SPIFFE Helper',
    title: { en: 'Support for additional JWT-SVID audiences', es: 'Compatibilidad con audiencias adicionales en JWT-SVID' },
    description: {
      en: 'Emiliano Spinella added support for additional audiences in JWT-SVIDs. The SPIFFE Helper v0.9.0 release notes credit his merged pull request.',
      es: 'Emiliano Spinella agregó compatibilidad con audiencias adicionales en JWT-SVID. Las notas de SPIFFE Helper v0.9.0 acreditan su pull request integrado.',
    },
    url: 'https://github.com/spiffe/spiffe-helper/pull/213',
    links: [
      {
        label: { en: 'v0.9.0 release notes', es: 'Notas de la versión v0.9.0' },
        url: 'https://github.com/spiffe/spiffe-helper/releases/tag/v0.9.0',
      },
    ],
    relatedLinks: [
      { label: { en: 'KWIF research', es: 'Investigación KWIF' }, path: '/research/kwif/' },
      { label: { en: 'federid project', es: 'Proyecto federid' }, path: '/projects/#federid' },
    ],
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
    id: 'ti-inside-internet-of-things', category: 'publications', kind: 'article', date: '2014-01-09',
    organization: 'TI INSIDE',
    title: { en: 'The Challenge of the Internet of Things', es: 'El desafío del Internet de las cosas' },
    description: {
      en: 'Emiliano Spinella writes about the infrastructure and interoperability challenges of connecting everyday objects to the internet.',
      es: 'Emiliano Spinella escribe sobre los desafíos de infraestructura e interoperabilidad que plantea conectar objetos cotidianos a internet.',
    },
    links: [
      { label: 'English', language: 'en', url: 'https://tiinside.com.br/en/09/01/2014/the-challenge-of-the-internet-of-things/' },
      { label: 'Español', language: 'es', url: 'https://www.tiinside.com.br/es/09/01/2014/El-desaf%C3%ADo-del-Internet-de-las-cosas/' },
      { label: 'Português', language: 'pt', url: 'https://tiinside.com.br/09/01/2014/o-desafio-da-internet-das-coisas/' },
    ],
  },
  {
    id: 'nex-lpi', category: 'publications', kind: 'article', language: 'es', date: '2006',
    organization: 'NEX IT Specialist',
    issueNumber: '31',
    pagination: '22–26',
    title: 'Certificación LPI — Linux Professional Institute',
    author: 'Emiliano Francisco Spinella',
    description: {
      en: 'A Spanish-language technical article on GNU/Linux professional certifications, Linux system administration and preparing for LPIC exams.',
      es: 'Artículo técnico en español sobre certificaciones profesionales de GNU/Linux, administración de sistemas Linux y preparación para los exámenes LPIC.',
    },
    url: 'https://www.scribd.com/document/89615616/Certificacion-Lpi',
    links: [
      {
        label: { en: 'Archived magazine issue', es: 'Número archivado de la revista' },
        url: 'https://archive.org/details/nex-it-31/page/n21/mode/2up',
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
