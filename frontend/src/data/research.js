// Publication metadata comes from the UOC records. Degree names come from the thesis PDFs.
import { PROJECTS } from './site.js';

const author = 'Emiliano Francisco Spinella';
const university = 'Universitat Oberta de Catalunya (UOC)';
const thesisAward = {
  name: 'Matrícula de Honor',
  explanation: { en: 'highest academic distinction for the thesis', es: 'máxima distinción académica del trabajo final' },
};
const federid = PROJECTS.find(({ id }) => id === 'federid');

export const research = [
  {
    id: 'kwif-thesis',
    slug: 'kwif',
    path: '/research/kwif/',
    acronym: 'KWIF',
    author,
    organization: university,
    language: 'en',
    date: '2025-01-07',
    title: 'Kubernetes workload identity federation',
    thesisAward,
    url: 'https://hdl.handle.net/10609/152143',
    recordUrl: 'https://openaccess.uoc.edu/items/047a1254-f2c0-4d47-8e0f-80e4f4c80a5e',
    pdfUrl: 'https://openaccess.uoc.edu/bitstreams/0f11a5af-d16c-4596-9241-62379d306123/download',
    degree: {
      year: 2025,
      title: {
        en: 'Master’s Degree in Cybersecurity and Privacy',
        es: 'Máster Universitario en Ciberseguridad y Privacidad',
      },
      award: {
        en: 'Premio Extraordinario for overall performance in the master’s degree, 2024–2025 academic year.',
        es: 'Premio Extraordinario por el rendimiento académico global en el máster, curso 2024–2025.',
      },
    },
    description: {
      en: 'A way for applications running on Kubernetes to prove their identity and access services across clouds without storing long-lived credentials.',
      es: 'Una forma de que las aplicaciones que se ejecutan en Kubernetes acrediten su identidad y accedan a servicios en distintas nubes sin guardar credenciales de larga duración.',
    },
    summary: {
      en: 'KWIF compares the workload identity systems of AWS, Azure and Google Cloud and proposes a common federation model. The thesis implements the model in Federid and tests its feasibility for Kubernetes API access and for deployments across clouds and clusters.',
      es: 'KWIF compara los sistemas de identidad de cargas de trabajo de AWS, Azure y Google Cloud y propone un modelo común de federación. El trabajo implementa el modelo en Federid y evalúa su viabilidad para acceder a la API de Kubernetes y para despliegues en distintas nubes y clústeres.',
    },
    problem: {
      en: 'Each cloud configures trust between Kubernetes workloads and its services differently. For teams running the same application across providers, these differences multiply the work of managing identities and credentials.',
      es: 'Cada proveedor configura de forma distinta la confianza entre las cargas de trabajo de Kubernetes y sus servicios. Para los equipos que ejecutan la misma aplicación con varios proveedores, esas diferencias multiplican el trabajo de gestionar identidades y credenciales.',
    },
    approach: {
      en: 'Federid uses annotations on Kubernetes service accounts to declare identity settings. A mutating admission webhook configures pods to receive short-lived identity tokens. Depending on the deployment, Kubernetes or SPIFFE/SPIRE issues those tokens for federation with OpenID Connect.',
      es: 'Federid usa anotaciones en las cuentas de servicio de Kubernetes para declarar la configuración de identidad. Un webhook de admisión mutante configura los pods para que reciban tokens de identidad de corta duración. Según el despliegue, Kubernetes o SPIFFE/SPIRE emite esos tokens para federar identidades mediante OpenID Connect.',
    },
    contributions: {
      en: [
        'Compares managed workload identity in Amazon EKS, Azure AKS and Google Kubernetes Engine.',
        'Implements a shared configuration model in the open-source Federid tool.',
        'Exercises Kubernetes API access and single-cloud, multicloud and multicluster scenarios in a proof of concept. The multicluster setup uses SPIFFE/SPIRE as the token issuer.',
      ],
      es: [
        'Compara la identidad de cargas de trabajo gestionada en Amazon EKS, Azure AKS y Google Kubernetes Engine.',
        'Implementa un modelo de configuración común en Federid, una herramienta de código abierto.',
        'Prueba el acceso a la API de Kubernetes y escenarios de una sola nube, varias nubes y varios clústeres. La configuración con varios clústeres usa SPIFFE/SPIRE como emisor de tokens.',
      ],
    },
    keywords: {
      en: ['Kubernetes security', 'workload identity', 'OpenID Connect (OIDC)', 'SPIFFE/SPIRE'],
      es: ['seguridad de Kubernetes', 'identidad de cargas de trabajo', 'OpenID Connect (OIDC)', 'SPIFFE/SPIRE'],
    },
    technologies: ['Kubernetes ServiceAccount', 'Kubernetes MutatingWebhookConfiguration', 'AWS', 'Azure', 'Google Cloud'],
    repositories: [
      { title: 'federid/federid', url: federid.repo },
      { title: 'federid/helm-charts', url: federid.helmCharts },
    ],
    relatedReferences: ['kubernetes', 'spiffe-helper-jwt-svid'],
  },
  {
    id: 'eson-thesis',
    slug: 'eson',
    path: '/research/eson/',
    acronym: 'ESON',
    author,
    organization: university,
    language: 'en',
    date: '2021-12-28',
    title: 'Event Streaming Open Network',
    thesisAward,
    url: 'https://hdl.handle.net/10609/140027',
    recordUrl: 'https://openaccess.uoc.edu/items/4e426609-cd59-40eb-8ec8-691e4015384b',
    pdfUrl: 'https://openaccess.uoc.edu/bitstreams/bfb2ab6e-3e95-4303-8a4b-ed0313f1333c/download',
    degree: {
      year: 2022,
      title: {
        en: 'Master’s Degree in Computer Engineering',
        es: 'Máster Universitario en Ingeniería Informática',
      },
    },
    description: {
      en: 'An open network design for organizations to discover and share real-time event streams across systems.',
      es: 'Un diseño de red abierta para que distintas organizaciones encuentren y compartan flujos de eventos en tiempo real entre sus sistemas.',
    },
    summary: {
      en: 'ESON applies ideas from free, open and neutral networks to real-time event exchange. The thesis describes the roles, components and protocols needed to give developers a common way to discover, publish and subscribe to streams across organizations. A proof of concept exercises the core client and server operations.',
      es: 'ESON aplica los principios de las redes libres, abiertas y neutrales al intercambio de eventos en tiempo real. La tesis describe los roles, componentes y protocolos necesarios para que los equipos de desarrollo puedan descubrir, publicar y suscribirse a flujos entre organizaciones. Una prueba de concepto evalúa las operaciones básicas del cliente y del servidor.',
    },
    problem: {
      en: 'Organizations often have to negotiate formats, protocols and interfaces before they can exchange live data. Existing integrations tend to rely on provider-specific technologies or formats designed for a particular industry.',
      es: 'Las organizaciones suelen tener que acordar formatos, protocolos e interfaces antes de intercambiar datos en tiempo real. Las integraciones existentes suelen depender de tecnologías de un proveedor o de formatos diseñados para una industria concreta.',
    },
    approach: {
      en: 'The architecture separates event transport from discovery. Brokers carry the events, a naming service resolves flow identifiers through DNS, and a client and server use the Flow Namespace Accessing Protocol (FNAP) to manage flows and subscriptions. Flow processors can transform streams at the network edge.',
      es: 'La arquitectura separa el transporte de eventos de su descubrimiento. Los brokers transportan los eventos, un servicio de nombres resuelve los identificadores de los flujos mediante DNS y un cliente y un servidor usan el protocolo FNAP (Flow Namespace Accessing Protocol) para gestionar flujos y suscripciones. Los procesadores pueden transformar los flujos en el borde de la red.',
    },
    contributions: {
      en: [
        'Identifies requirements for a public flow registry, a namespace for users, a common subscription protocol and payload formats that can work across industries.',
        'Defines network participant roles, components and message flows for one-way and two-way subscriptions.',
        'Demonstrates user authentication, flow creation, flow description and remote subscriptions with an initial Go client and server.',
      ],
      es: [
        'Identifica requisitos para un registro público de flujos, un espacio de nombres para usuarios, un protocolo común de suscripción y formatos de datos que puedan funcionar en distintos sectores.',
        'Define los roles de los participantes, los componentes y los intercambios de mensajes para suscripciones unidireccionales y bidireccionales.',
        'Demuestra la autenticación de usuarios, la creación y la consulta de flujos y las suscripciones remotas con un cliente y un servidor iniciales en Go.',
      ],
    },
    keywords: {
      en: ['event streaming', 'open networks', 'network protocol', 'COVID-19'],
      es: ['streaming de eventos', 'redes abiertas', 'protocolo de red', 'COVID-19'],
    },
    technologies: ['DNS', 'TCP', 'Go', 'Apache Kafka', 'FNAP'],
    repositories: [
      { title: 'syndeno/draft-spinella-event-streaming-open-network', url: 'https://github.com/syndeno/draft-spinella-event-streaming-open-network' },
    ],
    relatedReferences: ['eson', 'uoc-eson-article'],
    relatedDescription: {
      en: 'The later IETF Internet-Draft presents the architecture and protocol as a standards proposal. The Datatracker lists the draft as expired.',
      es: 'El Internet-Draft posterior presenta la arquitectura y el protocolo como una propuesta de estandarización. El Datatracker registra el borrador como vencido.',
    },
  },
];

export const researchBySlug = Object.fromEntries(research.map((work) => [work.slug, work]));
