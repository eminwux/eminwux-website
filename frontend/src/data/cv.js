// Full CV data — eminwux

export const CV = {
  headline: "Cloud Engineering Lead · Platform & Engineering Strategy · Executive MBA",
  summary: [
    "Senior technology leader with over 20 years of experience shaping engineering organizations, cloud platforms, and operating models in enterprise and regulated environments. Proven ownership of platform strategy, architectural direction, and execution across business-critical systems at scale.",
    "Track record leading cloud and platform engineering functions spanning AWS, Azure, GCP, Kubernetes, and modern DevOps practices, with strong emphasis on governance, security, reliability, and operational maturity. Trusted to design and evolve platforms that balance innovation with risk management, compliance, and long-term sustainability.",
    "Executive MBA combined with advanced education in Computer Engineering and Cybersecurity provides a strong foundation for executive decision-making, stakeholder alignment, and translating business objectives into coherent technology and organizational strategy."
  ],
  pdfUrl: "/assets/eminwux-cv.pdf",

  topSkills: ["Professional Skills", "Technical Architecture", "Team Leadership"],

  skills: [
    "AWS", "Azure", "GCP", "Kubernetes", "DevOps", "Terraform", "Ansible",
    "CI/CD", "IAM", "mTLS", "Zero Trust", "Grafana", "OpenTelemetry",
    "Python", "Go", "TypeScript", "Java / SpringBoot", "Angular",
    "Linux", "VMware", "XEN", "Perl", "PHP", "PL/SQL"
  ],

  languages: [
    { name: "Spanish", level: "Native / Bilingual" },
    { name: "English", level: "Native / Bilingual" },
    { name: "French",  level: "Elementary" },
    { name: "Ancient Greek", level: "Elementary" }
  ],

  experience: [
    {
      company: "MSIG Specialty Marine",
      title: "Cloud Engineering Lead",
      location: "Rotterdam, Netherlands",
      period: "Aug 2025 — Present",
      summary:
        "Leading cloud platform engineering within a regulated insurance environment, specialized in Azure & AKS. Combines hands-on technical leadership with team leadership to evolve secure, enterprise-grade platforms supporting critical business systems.",
      bullets: [
        "Technical & team leadership — mentor and coordinate Cloud Engineers, set technical direction and best practices",
        "Azure platforms — design resilient architectures across networking, identity, compute, storage, and DR",
        "Kubernetes & platform engineering — operate and standardize AKS clusters and shared platform services",
        "IaC & automation — Terraform-based provisioning, CI/CD pipelines, operational automation",
        "Security, governance & compliance — enforce cloud governance, access controls, security baselines",
        "Reliability & operations — improve stability, observability, and operational maturity for production workloads"
      ]
    },
    {
      company: "Accenture España",
      title: "Cloud Engineering Lead",
      location: "Valencia, Spain",
      period: "Jan 2025 — Jul 2025",
      summary:
        "Led a team of Cloud Engineers to design, automate, and optimize large-scale multi-cloud infrastructures across AWS, GCP, and Azure.",
      bullets: [
        "Cloud architecture & automation — high-availability, cost-efficient solutions",
        "Kubernetes & DevOps — containerized workloads, CI/CD pipelines, cloud security",
        "FinOps & cost optimization — reduced cloud expenses through infrastructure efficiency",
        "Security & observability — IAM, mTLS, Zero Trust, Grafana, OpenTelemetry"
      ]
    },
    {
      company: "Syndeno",
      title: "Co-Founder & CTO",
      location: "Valencia, Spain",
      period: "Feb 2021 — Jan 2025 · 4 yrs",
      summary:
        "Founded Syndeno, a CI/CD DevOps platform for Kubernetes designed to streamline cloud-native delivery. Defined product vision, technical strategy, and execution, leading cross-functional teams.",
      bullets: [
        "Secured €325K in EU Next Generation funding based on my Master's thesis \"Event Streaming Open Network\"",
        "Designed and launched Syndeno Platform — integrated Kubernetes management with CI/CD automation (web + CLI)",
        "Recruited and built the founding engineering team",
        "Architected the full-stack platform — Java SpringBoot, Go, TypeScript, Angular",
        "Built IaC (Terraform, Kubernetes, Ansible) for AWS / Azure / GCP",
        "Owned the full SDLC under Agile, optimized cloud security (IAM, mTLS, Zero Trust)",
        "Established Syndeno as a recognized automation & cloud-native technology provider"
      ]
    },
    {
      company: "Lanzadera",
      title: "Entrepreneur In Residence",
      location: "Valencia, Spain",
      period: "Jul 2021 — Jun 2024",
      summary:
        "After incubation at Demium, Syndeno was accepted into the Lanzadera accelerator program."
    },
    {
      company: "Demium",
      title: "Entrepreneur In Residence",
      location: "Valencia, Spain",
      period: "Feb 2021 — Jul 2021",
      summary:
        "Joined Demium's incubation program — building startup teams that detect problems and solve them with scalable tech. Left after completing the program and securing pre-seed investment for Syndeno."
    },
    {
      company: "Telefónica Tech",
      title: "Global Technical Product Manager — Edge Computing",
      location: "Spain",
      period: "Jun 2020 — Jan 2021",
      summary:
        "Fixed-term project on Edge Computing — evaluated and designed cloud-edge architectures for low-latency, AI-driven workloads with AWS Outposts, Azure Edge, and Google Anthos.",
      bullets: [
        "Developed technical strategies for edge adoption (latency, scalability, security)",
        "Defined 5G + AI use cases influencing cloud-edge product roadmaps",
        "Designed hybrid cloud-edge architectures integrating hyperscaler solutions",
        "Worked on strategic partnerships aligning business and technical objectives"
      ]
    },
    {
      company: "CloudBlue",
      title: "Senior Global Product Manager",
      location: "Barcelona, Spain",
      period: "Oct 2016 — Mar 2019 · 2 yrs 6 mos",
      summary:
        "Led a team of 5 Product Managers driving global strategy for IaaS and cloud automation — multi-cloud orchestration, hosting, DevOps automation for telcos, MSPs and enterprises.",
      bullets: [
        "Designed and launched Ingram Micro Cloud Orchestrator (IMCO) — multi-cloud over AWS / Azure / SoftLayer / VMware / OpenStack",
        "Launched WebHosting Plesk — automated hosting for telecom and hosting providers",
        "Defined and executed global cloud strategy across product, engineering and partner ecosystems"
      ]
    },
    {
      company: "ISTEA",
      title: { en: "Lecturer in Computer Networks", es: "Docente de Redes Informáticas" },
      location: "Buenos Aires, Argentina",
      period: { en: "Jul 2014 — Jul 2015", es: "jul 2014 — jul 2015" }
    },
    {
      company: "Level 3 Communications",
      title: "Regional Product Manager",
      location: "Buenos Aires, Argentina",
      period: "Feb 2011 — Oct 2015 · 4 yrs 9 mos",
      summary:
        "Led Cloud Services strategy for Latin America — product development, GTM execution, and multi-million-dollar revenue growth across AR, BR, CL, CO, EC, VE.",
      bullets: [
        "Developed and launched Level 3's IaaS offering — defined scope and successful market adoption",
        "Managed a P&L exceeding $10M in revenue (2012–2014)",
        "Awarded \"A Level of Excellence Award 2014\" by Level 3's Global CMO",
        "Led enterprise cloud strategy: OS, Databases, SAP Managed Services",
        "Acted as pre-sales technical expert securing high-value enterprise contracts"
      ]
    },
    {
      company: "Telmex",
      title: "Regional Product Manager",
      location: "Buenos Aires, Argentina",
      period: "Mar 2010 — Feb 2011",
      summary:
        "Owned product strategy for SMB and Home Broadband & Telephony services across Argentina, Uruguay, and Paraguay."
    },
    {
      company: "IPLAN",
      title: "Product Manager",
      location: "Buenos Aires, Argentina",
      period: "Sep 2008 — Mar 2010",
      summary:
        "Led Data Center, Cloud Services, and E-Commerce product development for the SMB market — virtualization, cloud computing, e-commerce automation.",
      bullets: [
        "Launched IPLAN's E-Commerce strategy — Ruby on Rails portal integrated with Google Apps and 3rd-party services",
        "Deployed hybrid virtualization services leveraging XEN and VMware"
      ]
    },
    {
      company: "IPLAN",
      title: "Technology Project Leader",
      location: "Buenos Aires, Argentina",
      period: "Apr 2007 — Sep 2008",
      summary:
        "Managed enterprise IT projects across cloud, security, and data storage infrastructure.",
      bullets: [
        "Led IT infrastructure projects: email, antivirus/antispam, virtualized security (Fortinet UTM)",
        "Administered a 60K-mailbox enterprise email system on IronPort + NetApp + RHEL",
        "Executed a large-scale migration of a CriticalPath email platform"
      ]
    },
    {
      company: "IPLAN",
      title: "Operations Engineer",
      location: "Buenos Aires, Argentina",
      period: "Apr 2005 — Apr 2007",
      summary:
        "Third-level Data Center ops & engineering — Linux infrastructures and automation scripting for cloud and network security.",
      bullets: [
        "Administered 300+ Linux servers",
        "Developed integration scripts in Perl, Python, PHP, PL/SQL automating network and cloud platform ops",
        "Implemented H.323 endpoint automation for Cisco 7400, IAD, VG248, Audiocodes MP2000",
        "Built Antivirus/Antispam reporting (PHP, MySQL, GD, Perl, Python)"
      ]
    }
  ],

  education: [
    { researchSlug: "kwif", period: { en: "Sep 2022 — Jan 2025", es: "sep 2022 — ene 2025" } },
    { school: "EDEM Escuela de Empresarios",      degree: "Executive MBA",                     period: "Oct 2022 — Sep 2023" },
    { researchSlug: "eson", period: { en: "Feb 2020 — Jan 2022", es: "feb 2020 — ene 2022" } },
    { school: "Universidad Argentina de la Empresa", degree: "Bachelor's, Computer Engineering", period: "2009 — 2014" }
  ],

  certifications: [
    { name: "RHCE — Red Hat Certified Engineer", issuer: "Red Hat", year: "2008" }
  ]
};
