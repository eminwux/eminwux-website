// Static site data for eminwux.com

export const PROFILE = {
  name: "Emiliano Spinella",
  handle: "eminwux",
  nick: "inwx",
  role: "Computer Engineer · Containers · GNU/Linux",
  location: "Netherlands",
  bio: [
    "I'm a computer engineer who loves the parts of computing most people abstract away — containers, cgroups, namespaces, terminals, shells, and the long, weird history of Unix.",
    "I build self-hosted, open-source infrastructure tools, and I run a YouTube channel where I tell the stories behind the technology we use every day."
  ]
};

export const SOCIAL = {
  github: "https://github.com/eminwux",
  twitter: "https://x.com/eminwux",
  linkedin: "https://www.linkedin.com/in/eminwux",
  youtube: "https://www.youtube.com/@eminwux",
  instagram: "https://www.instagram.com/eminwux/",
  email: "mailto:me@eminwux.com"
};

export const SOCIAL_PROFILE_LABELS = {
  github: "GitHub",
  twitter: "X",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  instagram: "Instagram",
};

export const COMMUNITY = {
  discord: "https://discord.gg/r3jNVyKjya"
};

export const PROJECTS = [
  {
    id: 'kukeon',
    name: 'Kukeon',
    compactName: 'kukeon',
    url: 'https://kukeon.io',
    repo: 'https://github.com/eminwux/kukeon',
    screenshot: '/projects/kukeon-workbench.png',
    screenshotWidth: 3200,
    screenshotHeight: 2000,
    screenshotSource: 'https://github.com/eminwux/kukeon/blob/main/docs/site/assets/screenshots/console.png',
    stack: ['Go', 'containerd', 'CNI', 'cgroups', 'YAML'],
    en: {
      tagline: 'Your Linux workbench for terminals and AI agents.',
      description: 'Run persistent, isolated Linux environments and AI coding agents side by side from your browser. Self-hosted, open source and defined as code.',
      bullets: [
        'Runs on Linux with containerd, CNI and cgroups.',
        'Defines environments and agent configuration through YAML Blueprints and Configs.',
        'Supports shared terminals and unattended or scheduled agent runs.',
        'Licensed under Apache 2.0.',
      ],
      caption: 'The Kukeon workbench with demo terminals and agents',
    },
    es: {
      tagline: 'Tu espacio de trabajo Linux para terminales y agentes de IA.',
      description: 'Ejecutá entornos Linux aislados y persistentes junto a agentes de programación con IA, desde el navegador. De código abierto, alojado en tu infraestructura y definido como código.',
      bullets: [
        'Funciona en Linux con containerd, CNI y cgroups.',
        'Define los entornos y los agentes con Blueprints y Configs en YAML.',
        'Permite compartir terminales y ejecutar agentes sin supervisión o en horarios programados.',
        'Licencia Apache 2.0.',
      ],
      caption: 'El espacio de trabajo de Kukeon con terminales y agentes de demostración',
    },
  },
  {
    id: 'sbsh',
    name: 'sbsh',
    url: 'https://sbsh.io',
    repo: 'https://github.com/eminwux/sbsh',
    screenshot: '/projects/sbsh-terraform.png',
    screenshotWidth: 1094,
    screenshotHeight: 694,
    screenshotSource: 'https://github.com/eminwux/sbsh/blob/main/docs/assets/demo-terraform.gif',
    stack: ['Go', 'PTY', 'YAML', 'Unix'],
    en: {
      tagline: 'Terminal environments as code.',
      description: 'Define reproducible, persistent and shareable terminal sessions using YAML. Reconnect whenever you want and collaborate with your team.',
      bullets: [
        'Declarative TerminalProfile manifests configure the environment, hooks, prompt and lifecycle.',
        'Persistent sessions survive network drops.',
        'Multiple people can attach to the same terminal for pair programming.',
        'A programmatic API and structured logs support automation.',
      ],
      caption: 'The sbsh Terraform workspace demo',
    },
    es: {
      tagline: 'Entornos de terminal como código.',
      description: 'Definí sesiones de terminal reproducibles, persistentes y compartidas con YAML. Volvé a conectarte cuando quieras y colaborá con tu equipo.',
      bullets: [
        'Los manifiestos TerminalProfile configuran el entorno, los hooks, el prompt y el ciclo de vida.',
        'Las sesiones persisten aunque se corte la conexión.',
        'Varias personas pueden conectarse a una misma terminal para programar en equipo.',
        'Una API y logs estructurados facilitan la automatización.',
      ],
      caption: 'La demostración de sbsh con un espacio de trabajo de Terraform',
    },
  },
  {
    id: 'federid',
    name: 'federid',
    secondary: true,
    repo: 'https://github.com/federid/federid',
    helmCharts: 'https://github.com/federid/helm-charts',
    researchSlug: 'kwif',
    relatedReferenceId: 'spiffe-helper-jwt-svid',
    stack: ['Go', 'Kubernetes', 'SPIFFE/SPIRE', 'Helm'],
    en: {
      description: 'Federates Kubernetes workload identities for secure access to AWS, Azure and Google Cloud services using Kubernetes service-account tokens or SPIFFE/SPIRE.',
    },
    es: {
      description: 'Federa identidades de cargas de trabajo de Kubernetes para acceder de forma segura a servicios de AWS, Azure y Google Cloud mediante tokens de cuentas de servicio de Kubernetes o SPIFFE/SPIRE.',
    },
  },
  {
    id: 'ocid',
    name: 'ocid',
    secondary: true,
    repo: 'https://github.com/eminwux/ocid',
    stack: ['Go', 'OAuth 2.0', 'OpenID Connect', 'PKCE'],
    en: {
      description: 'A command-line tool for running authentication flows and managing tokens with OAuth 2.0 authorization servers and OpenID Connect identity providers. It supports authorization code with PKCE and client credentials.',
    },
    es: {
      description: 'Herramienta de línea de comandos para ejecutar flujos de autenticación y gestionar tokens con servidores de autorización OAuth 2.0 y proveedores de identidad OpenID Connect. Admite el flujo de código de autorización con PKCE y el de credenciales de cliente.',
    },
  },
];

export const VIDEOS = [
  {
    id: "1U10tCR1Axo",
    title: "Omarchy: mi primera prueba del Linux de DHH",
    duration: null,
    uploadDate: "2026-08-23T00:00:00+02:00",
    lang: "es",
    description:
      "Omarchy es un sistema Linux moderno, atractivo y opinionado construido sobre Arch, Hyprland y Quickshell. En esta primera prueba exploro la visión de DHH: un Linux para gente a la que le gustan las computadoras, con una experiencia lista para usar, maleable y pensada también para gaming y herramientas de IA.",
    tags: ["Omarchy", "Arch Linux", "Hyprland", "DHH", "Linux"]
  },
  {
    id: "1QFqUFEPGRw",
    title: "chroot: la raíz falsa que cambió el mundo de un proceso",
    thumbnailOverride: "/blog/chroot-raiz-falsa/og.jpg",
    duration: "17:16",
    uploadDate: "2026-07-29T03:09:19-07:00",
    lang: "es",
    description:
      "Mucho antes de Docker y de Linux, UNIX V7 ya podía presentar un directorio cualquiera como la raíz completa de un proceso. Esta es la historia de las pocas líneas de código que convirtieron `/` en una propiedad contextual, de la salida que todavía permitía `..` y de por qué `chroot` fue una raíz conceptual de los contenedores sin ser todavía un contenedor ni una cárcel de seguridad.",
    tags: ["chroot", "Unix", "Linux", "Contenedores", "Historia"]
  },
  {
    id: "Kqbg1xHZbuw",
    title: "Linux Quedó Obsoleto: La Discusión que Marcó la Historia",
    duration: "33:18",
    uploadDate: "2025-05-15T09:00:33-07:00",
    lang: "es",
    description:
      "En 1992, Andrew Tanenbaum publicó un mensaje en Usenet que cambió el rumbo de la historia: 'Linux is obsolete'. Lo que siguió fue uno de los debates más legendarios del software libre — un duelo de visiones entre el académico del microkernel y el joven estudiante que estaba reescribiendo Unix desde cero. En este video reconstruyo la discusión original, los argumentos técnicos sobre kernels monolíticos vs microkernels, y por qué Linus Torvalds terminó cambiando el mundo a pesar de tener (técnicamente) toda la razón en contra.",
    tags: ["Linux", "Unix", "Historia", "Kernel"]
  },
  {
    id: "RJYe_uRVJi4",
    title: "BSD: The Hidden History of the Forgotten Unix",
    duration: "39:48",
    uploadDate: "2025-05-29T09:00:54-07:00",
    lang: "en",
    description:
      "BSD shaped the internet. It gave us sockets, TCP/IP as we know it, vi, sendmail, and the core of macOS and the PlayStation. Yet most people don't know its story. This is the hidden history of the Berkeley Software Distribution — the Unix that almost won, the lawsuit that almost killed it, and the legacy that still runs on billions of devices today. Featuring rare documents and a direct reply from Ken Thompson.",
    tags: ["BSD", "Unix", "Berkeley", "History"]
  },
  {
    id: "tWVU7fEeH-8",
    title: "Microsoft vs. Linux: The All-Out War for the Future of Computing",
    duration: "43:06",
    uploadDate: "2025-05-22T10:36:24-07:00",
    lang: "en",
    description:
      "From 'Linux is a cancer' to 'Microsoft loves Linux' — the most dramatic reversal in tech history. This is the full story of the war between Microsoft and the open source movement: the leaked Halloween Documents, the SCO lawsuits, the patent threats, the Steve Ballmer years, and finally the strategic surrender that turned Microsoft into one of the largest contributors to the Linux kernel.",
    tags: ["Microsoft", "Linux", "Open Source", "History"]
  },
  {
    id: "nH6b23P-4MQ",
    title: "Cuando Linux se conectó: la historia oculta detrás del networking",
    duration: "23:29",
    uploadDate: "2025-06-28T09:19:26-07:00",
    lang: "es",
    description:
      "Antes de que Linux fuera el sistema operativo de internet, no podía ni siquiera hacer ping. Esta es la historia de cómo el kernel aprendió a hablar TCP/IP — los primeros parches de Ross Biro, la reescritura completa de Alan Cox, las guerras de drivers con tarjetas Ethernet de los 90, y el momento en que Linux dejó de ser un experimento universitario y se convirtió en la columna vertebral de la red.",
    tags: ["Linux", "Networking", "TCP/IP", "Historia"]
  },
  {
    id: "AJjJnbGW3OM",
    title: "Without macOS, Apple would have died: the true story",
    duration: "43:43",
    uploadDate: "2025-06-06T10:00:22-07:00",
    lang: "en",
    description:
      "In 1996, Apple was 90 days from bankruptcy. The company's operating system was a decade behind, Copland had collapsed, and the board was desperate. The acquisition that saved Apple wasn't an acquisition at all — it was a Trojan horse named NeXT that brought Steve Jobs back and quietly replaced the soul of the Mac with Unix. This is the true story of how macOS was born, and why without it, there would be no iPhone, no App Store, and no Apple as we know it.",
    tags: ["macOS", "NeXT", "Apple", "Unix"]
  },
  {
    id: "FscVGsYcdDQ",
    title: "GNU/Linux Terminal Language: Prompt & Streams",
    duration: "12:25",
    uploadDate: "2025-05-13T04:45:01-07:00",
    lang: "en",
    description:
      "Lesson 01 of the GNU/Linux Foundations course. Before you can do anything useful in a shell, you need to understand what the prompt is actually telling you, what stdin/stdout/stderr really are, and how the kernel wires file descriptors to your keyboard and screen. We start from absolute first principles — no copy-pasting commands, no magic.",
    tags: ["Linux", "Shell", "Tutorial", "Fundamentos"]
  },
  {
    id: 'Rch039H0SL4',
    title: 'Cómo Nació GNU/Linux',
    lang: 'es',
    description: 'Un video sobre el origen de GNU/Linux, incluido en el material de Sistemas Operativos de la UTN-FRA.',
    tags: ['GNU', 'Linux', 'Historia'],
  },
  {
    id: 'xD8p3PNhChE',
    title: 'La Transmutación de la Terminal',
    lang: 'es',
    description: 'Un video sobre la evolución de la terminal y la TTY, incluido en el material de Sistemas Operativos de la UTN-FRA.',
    tags: ['Terminal', 'TTY', 'Historia'],
  },
];

export const PLAYLISTS = [
  {
    title: "Historias Tech",
    description: { en: "Stories from the history of computing and Unix.", es: "Historias de la computación y de Unix." },
    url: "https://www.youtube.com/playlist?list=PLC8uYeu8H8E8Q-X_7SWO6zu80XmwpI35c"
  },
  {
    title: "Fundamentos de GNU/Linux",
    description: { en: "Foundations of GNU/Linux, from the prompt to streams.", es: "Fundamentos de GNU/Linux, del prompt a los flujos de datos." },
    url: "https://www.youtube.com/playlist?list=PLC8uYeu8H8E-wCStffP_sqyz_Bmlke0NW"
  },
  {
    title: "Directos",
    description: { en: "Live coding, kernel compilations and BSD installations.", es: "Programación en vivo, compilación del kernel e instalaciones de BSD." },
    url: "https://www.youtube.com/playlist?list=PLC8uYeu8H8E8fsT6t9HCU9Q2Rl3LP-tLW"
  }
];

export const STACK = [
  "Go", "Python", "Linux", "containerd", "Kubernetes", "CNI",
  "cgroups", "eBPF", "Bash", "PTY", "YAML", "Terraform"
];
