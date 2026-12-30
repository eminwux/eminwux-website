export const talksTitle = { en: 'Talks & Interviews', es: 'Charlas y entrevistas' };
export const talksIntro = {
  en: "Conference talks, television interviews, podcasts and technical sessions I've participated in over the years, covering cloud computing, infrastructure, open source and the evolution of technology.",
  es: 'Charlas, entrevistas, podcasts y conferencias en las que participé a lo largo de los años, sobre computación en la nube, infraestructura, software libre y la evolución de la tecnología.',
};

export const types = {
  podcast: { en: 'Podcast interview', es: 'Entrevista en podcast' },
  technical: { en: 'Technical talk', es: 'Charla técnica' },
  discussion: { en: 'Conference discussion', es: 'Debate en conferencia' },
  television: { en: 'Television interview', es: 'Entrevista televisiva' },
  conference: { en: 'Conference talk', es: 'Conferencia' },
};

const cxo = 'CXO Community | Por Oscar Schmitz';

// Keep dates specific to the edition. A podcast release need not match a YouTube upload.
export const appearances = [
  {
    id: 'codeadores', category: 'podcast', language: 'es', featured: true,
    year: 2025, audioDate: '2025-11-18', channel: 'Codeadores',
    title: 'Unix con Emiliano Spinella',
    audioUrl: 'https://podcasts.apple.com/no/podcast/unix-con-emiliano-spinella/id1774030219?i=1000737286415',
    description: {
      en: 'A conversation about Unix, Linux, BSD and the people who built these operating systems.',
      es: 'Una conversación sobre Unix, Linux, BSD y las personas que crearon estos sistemas operativos.',
    },
  },
  {
    id: 'discovering-tech-stories', category: 'podcast', language: 'es',
    year: 2022, audioDate: '2022-09-14', channel: 'Opground',
    title: 'Discovering Tech Stories #69', youtubeId: 'fcS99wMWYeY',
    referenceTitle: 'Emiliano Spinella, CTO & Co-Founder de Syndeno',
    audioUrl: 'https://www.ivoox.com/en/69-emiliano-spinella-cto-co-founder-de-audios-mp3_rf_92432887_1.html',
    description: {
      en: 'I talk about my career, entrepreneurship and leading an engineering team as CTO and co-founder of Syndeno.',
      es: 'Hablo de mi trayectoria, de emprender y de liderar un equipo de ingeniería como CTO y cofundador de Syndeno.',
    },
  },
  {
    id: 'valencia-codes', category: 'technical', language: 'en', featured: true,
    year: 2022, channel: 'Valencia Codes', event: 'Level Up #5',
    title: 'How Syndeno Platform Helps Startups To Scale Up', youtubeId: '-MnYnrGe1aE',
    description: {
      en: 'How early infrastructure decisions affect a startup’s ability to scale, with examples from Kubernetes and Apache Kafka.',
      es: 'Cómo las primeras decisiones de infraestructura afectan el crecimiento de una startup, con ejemplos de Kubernetes y Apache Kafka.',
    },
  },
  {
    id: 'sddc', category: 'discussion', language: 'es', duration: '24:14',
    year: 2014, channel: cxo, event: '7º Foro Level 3 de Tecnología y Negocios',
    title: 'SDDC: Adiós a la dependencia del Hardware', youtubeId: 'kKdmsgGixTI',
    relatedReferenceId: 'produ-level-3-forum',
    description: {
      en: 'Manuel Gimenez and I discuss how software-defined data centers reduce dependence on specific hardware.',
      es: 'Con Manuel Gimenez debatimos cómo los centros de datos definidos por software reducen la dependencia de hardware específico.',
    },
  },
  {
    id: 'telefe', category: 'television', language: 'es', featured: true, duration: '06:51',
    year: 2013, channel: 'Mazalan Comunicaciones', event: 'Telefé Rosario',
    title: 'Cloud Computing — Telefé Rosario', youtubeId: 'vkRlEnSsk-Q',
    description: {
      en: 'I joined Telefé Rosario on behalf of Level 3 to explain cloud computing to a television audience.',
      es: 'En representación de Level 3, expliqué la computación en la nube en la pantalla de Telefé Rosario.',
    },
  },
  {
    id: 'cloud-services', category: 'conference', language: 'es', duration: '41:32',
    year: 2012, channel: cxo, event: 'Level 3',
    title: 'Necesidades de los Servicios en la Nube', youtubeId: 'puYv_SIQogc',
    description: {
      en: 'As Regional Product Manager for Data Center services at Level 3, I presented cloud service models and what enterprises need from them.',
      es: 'Como gerente regional de producto de servicios de data center en Level 3, presenté los modelos de servicios en la nube y los requisitos de las empresas.',
    },
  },
].sort((a, b) => b.year - a.year).map(item => ({
  ...item,
  format: item.youtubeId ? (item.audioUrl ? 'both' : 'video') : 'audio',
  youtubeUrl: item.youtubeId && `https://www.youtube.com/watch?v=${item.youtubeId}`,
}));

export function tracking(item, source) {
  return {
    'data-appearance-id': item.id, 'data-video-id': item.youtubeId,
    'data-appearance-type': item.category, 'data-media-format': item.format,
    'data-channel-name': item.channel, 'data-publication-year': item.year,
    'data-language': item.language, 'data-source-section': source,
  };
}
