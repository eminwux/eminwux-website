export const topics = {
  unix: { en: 'Unix history', es: 'Historia de Unix' },
  linux: { en: 'Linux history', es: 'Historia de Linux' },
  bsd: { en: 'BSD', es: 'BSD' },
  os: { en: 'Operating systems', es: 'Sistemas operativos' },
  containers: { en: 'Containers', es: 'Contenedores' },
  terminals: { en: 'Terminals', es: 'Terminales' },
  openSource: { en: 'Open-source software', es: 'Software de código abierto' },
};

// Optional video notes support bibliography entries ({ title, url }), chapters
// ({ title, seconds }), a transcript ({ lang, paragraphs }), and project IDs.
export const videoNotes = {
  '1U10tCR1Axo': { topics: ['os', 'openSource'] },
  '1QFqUFEPGRw': {
    topics: ['unix', 'containers', 'os'],
    projectIds: ['kukeon'],
    bibliography: [
      { title: 'UNIX Seventh Edition · sys4.c', url: 'https://www.tuhs.org/cgi-bin/utree.pl?file=V7/usr/sys/sys/sys4.c' },
      { title: 'Linux man-pages · chroot(2)', url: 'https://man7.org/linux/man-pages/man2/chroot.2.html' },
    ],
  },
  'Kqbg1xHZbuw': { topics: ['linux', 'os', 'openSource'] },
  'RJYe_uRVJi4': { topics: ['bsd', 'unix', 'os', 'openSource'] },
  'tWVU7fEeH-8': { topics: ['linux', 'openSource'] },
  'nH6b23P-4MQ': { topics: ['linux', 'os'] },
  'AJjJnbGW3OM': { topics: ['unix', 'os'] },
  'FscVGsYcdDQ': { topics: ['terminals', 'os'], projectIds: ['sbsh'] },
  'Rch039H0SL4': { topics: ['linux', 'unix', 'os', 'openSource'] },
  'xD8p3PNhChE': { topics: ['terminals', 'unix', 'os'], projectIds: ['sbsh'] },
};

export const documentaryCopy = {
  en: {
    title: 'Documentaries and lessons',
    description: 'Stories behind Unix, Linux and BSD, and lessons on the systems and terminals we use today.',
    filter: 'Browse by subject',
    all: 'All subjects',
    subscribe: 'Subscribe on YouTube',
    playlists: 'Playlists',
    relatedArticles: 'Related articles',
    relatedVideos: 'Related documentaries and lessons',
    references: 'External references',
    bibliography: 'Bibliography',
    chapters: 'Chapters',
    transcript: 'Transcript',
    projects: 'Related open-source projects',
  },
  es: {
    title: 'Documentales y lecciones',
    description: 'Historias de Unix, Linux y BSD, y lecciones sobre los sistemas y terminales que usamos hoy.',
    filter: 'Explorá por tema',
    all: 'Todos los temas',
    subscribe: 'Suscribite en YouTube',
    playlists: 'Listas de reproducción',
    relatedArticles: 'Artículos relacionados',
    relatedVideos: 'Documentales y lecciones relacionados',
    references: 'Referencias externas',
    bibliography: 'Bibliografía',
    chapters: 'Capítulos',
    transcript: 'Transcripción',
    projects: 'Proyectos de código abierto relacionados',
  },
};
