export type Language = 'en' | 'fr' | 'kr';
export type PageId = 'home' | 'about' | 'projects' | 'stack' | 'contact';
export type ViewMode = 'desktop' | 'tablet' | 'mobile';
export type ProjectCategory = 'all' | 'verification' | 'design' | 'energy';

export const ASSETS = {
  portrait: '/assets/aistudio/image_62f89809.jpeg',
  cvPortrait: '/src/assets/images/junhee_portrait_chest_gray_1797886808130.jpg',
  cvPdf: '/assets/aistudio/CV_anglais_0c8cc81a.pdf',
  cvPdfFr: '/assets/aistudio/CV_francais_38f5477d.pdf',
  logos: {
    samsung: '/assets/aistudio/samsung-logo-removebg-preview_7f22a712.png',
    enseeiht: '/assets/aistudio/enseeiht_180x270_609325fc.png',
    strasbourg: '/assets/aistudio/univ-stras-1_6685c67d.png',
    hongik: '/assets/aistudio/____-removebg-preview_afb18722.png',
  },
} as const;

export const CONTACT_INFO = {
  name: 'Junhee Lee',
  email: 'ljhee54@gmail.com',
  phoneDisplay: '07 45 74 27 26',
  phoneHref: 'tel:+33745742726',
  address: '31200 Toulouse, France',
  cityCountry: 'Toulouse, France',
  linkedinUrl: 'https://www.linkedin.com/in/junhee-lee-8809a9303/',
} as const;

export interface ExperienceItem {
  id: string;
  logoKey: keyof typeof ASSETS.logos;
  organization: string;
  role: string;
  period: string;
  duration?: string;
  location: string;
  summary: string[];
}

export interface EducationItem {
  id: string;
  logoKey: keyof typeof ASSETS.logos;
  institution: string;
  degree: string;
  period: string;
  location: string;
  note?: string;
}

export interface LanguageSkill {
  id: string;
  name: string;
  level: string;
  credential: string;
  percent: number;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  visualType: 'cis' | 'uvm' | 'dtv' | 'energy';
  tag: string;
  title: string;
  shortDesc: string;
  organization: string;
  duration: string;
  role: string;
  overview: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  tools: string[];
  logoKey: keyof typeof ASSETS.logos;
}

export interface StackItem {
  id: string;
  name: string;
  category: string;
  description: string;
  symbol: string;
  group: 'core' | 'domain';
}

export interface PortfolioContent {
  statusBadge: string;
  nav: {
    home: string;
    about: string;
    projects: string;
    stack: string;
    contact: string;
  };
  actions: {
    downloadCv: string;
    previewCv: string;
    moreAboutMe: string;
    viewAllProjects: string;
    viewAllStack: string;
    backToProjects: string;
    sendMessage: string;
    openMailClient: string;
    close: string;
  };
  deviceModes: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  hero: {
    greeting: string;
    roleLine: string;
    bio: string;
    location: string;
  };
  homeSections: {
    recentProjects: string;
    careerHighlights: string;
    experienceTitle: string;
    educationTitle: string;
    stackTitle: string;
    cvBannerTitle: string;
    cvBannerSubtitle: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    educationTitle: string;
    experienceTitle: string;
    stackTitle: string;
    stackSummary: string;
    languagesTitle: string;
    researchTitle: string;
    cvSectionTitle: string;
    cvSectionDesc: string;
  };
  projects: {
    title: string;
    subtitle: string;
    filters: Record<ProjectCategory, string>;
    metaLabels: {
      organization: string;
      duration: string;
      scope: string;
      tools: string;
    };
    otherProjects: string;
  };
  stack: {
    title: string;
    subtitle: string;
    coreHeading: string;
    researchHeading: string;
    researchIntro: string;
    languagesHeading: string;
  };
  contact: {
    title: string;
    subtitle: string;
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    contactInfoTitle: string;
    detailsTitle: string;
    cvLabel: string;
    successTitle: string;
    successBody: string;
    validationError: string;
    copyEmail: string;
    copied: string;
  };
  footer: {
    cta: string;
    copyright: string;
    tagline: string;
    backTop: string;
  };
  experiences: ExperienceItem[];
  education: EducationItem[];
  languages: LanguageSkill[];
  researchInterests: string[];
  projectsList: ProjectItem[];
  stackList: StackItem[];
  cvModalTitle: string;
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  en: {
    statusBadge: 'Available for Work',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      stack: 'Stack',
      contact: 'Contact',
    },
    actions: {
      downloadCv: 'Download CV',
      previewCv: 'Preview CV',
      moreAboutMe: 'More about Me',
      viewAllProjects: 'View All Projects',
      viewAllStack: 'View All Stack',
      backToProjects: 'Back to Projects',
      sendMessage: 'Send Message',
      openMailClient: 'Open Email App',
      close: 'Close',
    },
    deviceModes: {
      desktop: 'Desktop',
      tablet: 'Tablet',
      mobile: 'Mobile',
    },
    hero: {
      greeting: "Hello Everyone! I'm Junhee Lee.",
      roleLine: 'Verification Engineer · Electrical Energy Systems',
      bio: 'Verification Engineer with 6 years of professional growth at Samsung Electronics. Expert in digital hardware verification, currently transitioning into the energy sector to specialize in power electronics and future power systems.',
      location: 'Toulouse, France',
    },
    homeSections: {
      recentProjects: 'Selected Engineering Work',
      careerHighlights: 'Experience & Education',
      experienceTitle: 'Professional Experience',
      educationTitle: 'Education',
      stackTitle: 'Stack',
      cvBannerTitle: 'Curriculum Vitae',
      cvBannerSubtitle: 'English PDF résumé covering 6 years at Samsung Electronics, education, and technical competences.',
    },
    about: {
      title: 'Get to Know Me',
      paragraphs: [
        "Hello, I'm Junhee Lee — a Verification Engineer with 6 years of hands-on experience at Samsung Electronics specializing in digital hardware design and verification (Verilog / SystemVerilog HDL) across SoC, Mobile CIS, Auto CIS, and IP blocks.",
        'With a strong foundation in problem-solving, UVM testbench architecture, and low-level embedded programming in C/C++, I am now transitioning into the energy sector in Toulouse, France, to specialize in power electronics, control engineering, and future power systems.',
      ],
      educationTitle: 'Education',
      experienceTitle: 'Experience',
      stackTitle: 'Stack',
      stackSummary:
        'My technical toolkit bridges semiconductor verification — SystemVerilog, Verilog HDL, UVM, and embedded C/C++ — with foundational electrical engineering in control theory, power system analysis, and power electronics.',
      languagesTitle: 'Languages',
      researchTitle: 'Research Interests',
      cvSectionTitle: 'Curriculum Vitae',
      cvSectionDesc: 'Preview the complete CV inline or download the PDF file directly.',
    },
    projects: {
      title: 'Engineering Work & Case Studies',
      subtitle: 'Selected technical domains from 6 years of semiconductor verification and current electrical energy studies.',
      filters: {
        all: 'All',
        verification: 'Verification',
        design: 'Hardware Design',
        energy: 'Energy Systems',
      },
      metaLabels: {
        organization: 'Organization',
        duration: 'Period',
        scope: 'Domain',
        tools: 'Core Tools & Skills',
      },
      otherProjects: 'Other Engineering Work',
    },
    stack: {
      title: 'My Tech Toolbox',
      subtitle: 'Languages, verification methodologies, and electrical engineering disciplines built across industry and academia.',
      coreHeading: 'Core Competences',
      researchHeading: 'Research Interests',
      researchIntro: 'Academic and engineering focus areas for power electronics and future grid systems at Toulouse INP - ENSEEIHT.',
      languagesHeading: 'Language Proficiency',
    },
    contact: {
      title: "Let's Connect!",
      subtitle: 'Available for engineering opportunities, internships, and technical collaborations in France and internationally.',
      formTitle: 'Message Me',
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Write a message...',
      contactInfoTitle: 'Contact',
      detailsTitle: 'Location & Documents',
      cvLabel: 'Download CV (PDF)',
      successTitle: 'Message ready to send',
      successBody: 'Your note has been drafted cleanly. Click below to open it in your default email app directed to ljhee54@gmail.com.',
      validationError: 'Please enter your name, a valid email address, and a message.',
      copyEmail: 'Copy email',
      copied: 'Copied',
    },
    footer: {
      cta: "Let's Connect!",
      copyright: '© 2026 Junhee Lee. All rights reserved.',
      tagline: 'Toulouse, France · Digital Verification & Electrical Energy Systems',
      backTop: 'Back to top',
    },
    experiences: [
      {
        id: 'samsung-ve',
        logoKey: 'samsung',
        organization: 'Samsung Electronics',
        role: 'Verification Engineer',
        period: 'Feb 2019 – Aug 2025',
        duration: '6 years',
        location: 'South Korea',
        summary: [
          'Proven understanding of digital hardware design and verification (Verilog / SystemVerilog HDL).',
          'Architecting and developing SystemVerilog/Verilog test benches and debugging to resolve failures and issues.',
          'Experience in SoC, Mobile CIS, Auto CIS, and IP verification using UVM alongside embedded low-level programming in C/C++.',
        ],
      },
      {
        id: 'samsung-intern',
        logoKey: 'samsung',
        organization: 'Samsung Electronics',
        role: 'Electronic Circuit Designer (Internship)',
        period: 'Jul 2018 – Sep 2018',
        duration: '3 months',
        location: 'South Korea',
        summary: ['Experience in Digital TV SoC IP design using Verilog and C.'],
      },
    ],
    education: [
      {
        id: 'toulouse-inp',
        logoKey: 'enseeiht',
        institution: 'Toulouse INP - ENSEEIHT',
        degree: 'Master of Science — Electrical Energy System',
        period: 'Sep 2026 – In Progress',
        location: 'Toulouse, France',
        note: 'Focus on power electronics, control engineering, and future power systems.',
      },
      {
        id: 'iief-strasbourg',
        logoKey: 'strasbourg',
        institution: 'IIEF Strasbourg (Université de Strasbourg)',
        degree: 'French Language Studies — DUEF B2',
        period: 'Sep 2025 – Jul 2026',
        location: 'Strasbourg, France',
        note: 'Intensive academic French program preparing for graduate engineering studies in France.',
      },
      {
        id: 'hongik',
        logoKey: 'hongik',
        institution: 'Hongik University',
        degree: 'Bachelor — Electrical and Electronic Engineering',
        period: 'Mar 2013 – Feb 2019',
        location: 'Seoul, South Korea',
        note: 'Relevant coursework: Control Theory, Power System Analysis, Physical Electronics, Energy System Engineering.',
      },
    ],
    languages: [
      {
        id: 'en',
        name: 'English',
        level: 'Advanced',
        credential: 'IELTS Academic: Band 7.0',
        percent: 90,
      },
      {
        id: 'fr',
        name: 'French',
        level: 'Intermediate',
        credential: 'DELF B2',
        percent: 72,
      },
      {
        id: 'kr',
        name: 'Korean',
        level: 'Native',
        credential: 'Mother Tongue',
        percent: 100,
      },
    ],
    researchInterests: [
      'Control Engineering',
      'Energy System',
      'Power Electronics & Control',
      'Power System',
    ],
    projectsList: [
      {
        id: 'cis-soc-verification',
        category: 'verification',
        visualType: 'cis',
        tag: 'Verification',
        title: 'SoC, Mobile CIS & Auto CIS Verification',
        shortDesc: 'Full-cycle digital hardware verification across mobile and automotive image sensor SoCs and IP blocks.',
        organization: 'Samsung Electronics',
        duration: 'Feb 2019 – Aug 2025',
        role: 'Verification Engineer',
        overview: [
          'Over six years at Samsung Electronics, verified complex digital subsystems including SoCs, Mobile CMOS Image Sensors (CIS), Automotive CIS, and dedicated IP blocks.',
          'Bridged RTL specifications with verification closure by debugging failures across hardware HDL and embedded low-level firmware.',
        ],
        sections: [
          {
            heading: 'Scope & Architecture',
            body: 'Executed block-level and system-level verification for Mobile CIS and Automotive CIS pipelines using Verilog and SystemVerilog HDL, ensuring strict adherence to functional and timing requirements.',
          },
          {
            heading: 'Embedded Integration',
            body: 'Combined HDL simulation environments with low-level C/C++ routines to validate hardware/software co-operation and reproduce corner-case failure scenarios efficiently.',
          },
          {
            heading: 'Key Strengths Applied',
            body: 'Structured root-cause debugging, cross-team technology integration, and disciplined verification workflows built over six consecutive years of commercial semiconductor delivery.',
          },
        ],
        tools: ['SystemVerilog', 'Verilog HDL', 'UVM', 'C / C++', 'Mobile CIS', 'Auto CIS'],
        logoKey: 'samsung',
      },
      {
        id: 'uvm-testbench',
        category: 'verification',
        visualType: 'uvm',
        tag: 'Verification',
        title: 'UVM Testbench Architecture & Debug',
        shortDesc: 'Reusable SystemVerilog/UVM verification environments for systematic stimulus generation and failure isolation.',
        organization: 'Samsung Electronics',
        duration: '2019 – 2025',
        role: 'Verification Engineer',
        overview: [
          'Architected and developed scalable SystemVerilog and Verilog test benches structured on the Universal Verification Methodology (UVM).',
          'Streamlined failure reproduction and waveform debugging to accelerate issue resolution across multiple IP and SoC iterations.',
        ],
        sections: [
          {
            heading: 'Testbench Design',
            body: 'Designed modular verification components separating sequence stimulus, drivers, monitors, scoreboards, and checking logic to support maintainability across product generations.',
          },
          {
            heading: 'Systematic Debugging',
            body: 'Analyzed complex simulation failures across RTL logic and testbench layers, isolating root causes through disciplined tracing and targeted regression testing.',
          },
        ],
        tools: ['UVM', 'SystemVerilog', 'Verilog HDL', 'Testbench Architecture', 'IP Verification'],
        logoKey: 'samsung',
      },
      {
        id: 'dtv-soc-design',
        category: 'design',
        visualType: 'dtv',
        tag: 'Hardware Design',
        title: 'Digital TV SoC IP Design',
        shortDesc: 'Hands-on RTL design and C verification experience for Digital TV system-on-chip intellectual property.',
        organization: 'Samsung Electronics (Internship)',
        duration: 'Jul 2018 – Sep 2018',
        role: 'Electronic Circuit Designer Intern',
        overview: [
          'Completed a summer engineering internship focused on Digital TV SoC IP design inside Samsung Electronics.',
          'Gained foundational production experience linking hardware description languages with software-level reference checks.',
        ],
        sections: [
          {
            heading: 'Implementation Scope',
            body: 'Contributed to Digital TV SoC IP design workflows using Verilog HDL alongside C-based programming and functional validation.',
          },
          {
            heading: 'Impact on Career Path',
            body: 'This internship directly led to a full-time Verification Engineer position at Samsung Electronics in February 2019.',
          },
        ],
        tools: ['Verilog HDL', 'C', 'Digital TV SoC', 'IP Design'],
        logoKey: 'samsung',
      },
      {
        id: 'electrical-energy-transition',
        category: 'energy',
        visualType: 'energy',
        tag: 'Energy Systems',
        title: 'Power Electronics & Energy Systems Transition',
        shortDesc: 'Graduate specialization uniting 6 years of disciplined digital engineering with power electronics and grid control.',
        organization: 'Toulouse INP - ENSEEIHT',
        duration: 'Sep 2026 – In Progress',
        role: 'MSc Student · Electrical Energy System',
        overview: [
          'Building upon an undergraduate degree in Electrical and Electronic Engineering from Hongik University and intensive French preparation (DUEF B2) in Strasbourg.',
          'Currently pursuing a Master of Science in Electrical Energy System at Toulouse INP - ENSEEIHT to contribute to power electronics and future power systems.',
        ],
        sections: [
          {
            heading: 'Academic Foundation',
            body: 'Core undergraduate coursework in Control Theory, Power System Analysis, Physical Electronics, and Energy System Engineering provides the theoretical anchor for this specialization.',
          },
          {
            heading: 'Research Direction',
            body: 'Interested in Control Engineering, Power Electronics & Control, Energy Systems, and Power System stability — bringing systematic verification rigor from semiconductors to modern energy infrastructure.',
          },
        ],
        tools: ['Control Engineering', 'Power Electronics', 'Power Systems', 'Energy Systems'],
        logoKey: 'enseeiht',
      },
    ],
    stackList: [
      {
        id: 'sv',
        name: 'SystemVerilog / Verilog HDL',
        category: 'Hardware Design & Verification',
        description:
          'Primary languages used across 6 years at Samsung Electronics for digital hardware design, RTL modeling, and building structured verification test benches.',
        symbol: 'SV',
        group: 'core',
      },
      {
        id: 'uvm',
        name: 'UVM',
        category: 'Universal Verification Methodology',
        description:
          'Industry-standard verification methodology applied to SoC, Mobile CIS, Automotive CIS, and IP verification to ensure modular, reusable testbench environments.',
        symbol: 'UVM',
        group: 'core',
      },
      {
        id: 'cpp',
        name: 'C / C++',
        category: 'Embedded Low-Level Programming',
        description:
          'Low-level embedded programming and hardware/software co-verification supporting SoC validation, Digital TV IP design, and debugging workflows.',
        symbol: 'C++',
        group: 'core',
      },
      {
        id: 'soc',
        name: 'SoC & CIS Verification',
        category: 'Semiconductor Systems',
        description:
          'Six years of practical engineering experience covering System-on-Chip, Mobile CMOS Image Sensors, Automotive CIS, and dedicated IP blocks.',
        symbol: 'CIS',
        group: 'core',
      },
      {
        id: 'control',
        name: 'Control Engineering',
        category: 'Research Interest',
        description:
          'Grounded in Control Theory coursework at Hongik University and advancing toward precision control of power conversion and energy systems.',
        symbol: 'CTL',
        group: 'domain',
      },
      {
        id: 'power-elec',
        name: 'Power Electronics & Control',
        category: 'Research Interest',
        description:
          'Core focus of the transition into the energy sector, bridging digital control hardware rigor with modern power conversion architectures.',
        symbol: 'PE',
        group: 'domain',
      },
      {
        id: 'energy-sys',
        name: 'Energy & Power Systems',
        category: 'MSc Specialization · ENSEEIHT',
        description:
          'Building on Power System Analysis, Physical Electronics, and Energy System Engineering toward resilient future electrical power systems.',
        symbol: 'EES',
        group: 'domain',
      },
    ],
    cvModalTitle: 'Curriculum Vitae — Junhee Lee',
  },

  fr: {
    statusBadge: 'Disponible pour travailler',
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      stack: 'Stack',
      contact: 'Contact',
    },
    actions: {
      downloadCv: 'Télécharger le CV',
      previewCv: 'Aperçu du CV',
      moreAboutMe: 'En savoir plus',
      viewAllProjects: 'Voir tous les projets',
      viewAllStack: 'Voir tout le stack',
      backToProjects: 'Retour aux projets',
      sendMessage: 'Envoyer le message',
      openMailClient: 'Ouvrir la messagerie',
      close: 'Fermer',
    },
    deviceModes: {
      desktop: 'Bureau',
      tablet: 'Tablette',
      mobile: 'Mobile',
    },
    hero: {
      greeting: "Bonjour ! Je m'appelle Junhee LEE.",
      roleLine: 'Ingénieur Vérification · Systèmes d’Énergie Électrique',
      bio: 'Ingénieur Vérification avec 6 ans d’expérience chez Samsung Electronics. Spécialiste de la vérification matérielle numérique, actuellement en transition vers le secteur de l’énergie pour me spécialiser en électronique de puissance et systèmes énergétiques futurs.',
      location: 'Toulouse, France',
    },
    homeSections: {
      recentProjects: 'Travaux d’ingénierie sélectionnés',
      careerHighlights: 'Parcours & Formation',
      experienceTitle: 'Expérience professionnelle',
      educationTitle: 'Formation',
      stackTitle: 'Compétences',
      cvBannerTitle: 'Curriculum Vitae',
      cvBannerSubtitle: 'CV complet au format PDF en français présentant mes 6 années chez Samsung Electronics, ma formation et mes compétences techniques.',
    },
    about: {
      title: 'Faire connaissance',
      paragraphs: [
        "Je m'appelle Junhee LEE, ingénieur vérification avec 6 ans d’expérience chez Samsung Electronics, spécialisé dans la conception et la vérification matérielle numérique (Verilog / SystemVerilog HDL) pour les SoC, Mobile CIS, Auto CIS et blocs IP.",
        'Doté d’un solide esprit d’analyse, d’une maîtrise de l’architecture de bancs de test UVM et de la programmation embarquée bas niveau en C/C++, j’effectue aujourd’hui une transition vers le secteur de l’énergie à Toulouse afin de me spécialiser en électronique de puissance, automatique et systèmes électriques futurs.',
      ],
      educationTitle: 'Formation',
      experienceTitle: 'Expérience',
      stackTitle: 'Stack technique',
      stackSummary:
        'Mes compétences associent la vérification semi-conducteur — SystemVerilog, Verilog HDL, UVM, C/C++ embarqué — aux fondamentaux du génie électrique : automatique, analyse des réseaux électriques et électronique de puissance.',
      languagesTitle: 'Langues',
      researchTitle: 'Intérêts de recherche',
      cvSectionTitle: 'Curriculum Vitae',
      cvSectionDesc: 'Consultez le CV directement ci-dessous ou téléchargez le fichier PDF.',
    },
    projects: {
      title: 'Travaux & Études de cas',
      subtitle: 'Domaines techniques issus de 6 années en vérification semi-conducteur et de ma spécialisation en énergie électrique.',
      filters: {
        all: 'Tout',
        verification: 'Vérification',
        design: 'Conception HW',
        energy: 'Énergie',
      },
      metaLabels: {
        organization: 'Organisation',
        duration: 'Période',
        scope: 'Domaine',
        tools: 'Outils & compétences',
      },
      otherProjects: 'Autres travaux',
    },
    stack: {
      title: 'Ma boîte à outils',
      subtitle: 'Langages, méthodologies de vérification et disciplines du génie électrique développés en industrie et à l’université.',
      coreHeading: 'Compétences clés',
      researchHeading: 'Intérêts de recherche',
      researchIntro: 'Axes de recherche en électronique de puissance et systèmes électriques futurs à Toulouse INP - ENSEEIHT.',
      languagesHeading: 'Langues',
    },
    contact: {
      title: 'Échangeons !',
      subtitle: 'Disponible pour des opportunités d’ingénierie, stages et collaborations techniques en France et à l’international.',
      formTitle: 'M’écrire',
      namePlaceholder: 'Nom',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Écrivez un message...',
      contactInfoTitle: 'Contact',
      detailsTitle: 'Localisation & Documents',
      cvLabel: 'Télécharger le CV (FR · PDF)',
      successTitle: 'Message prêt à envoyer',
      successBody: 'Votre message est prêt. Cliquez ci-dessous pour l’ouvrir dans votre messagerie vers ljhee54@gmail.com.',
      validationError: 'Veuillez saisir votre nom, une adresse email valide et un message.',
      copyEmail: 'Copier l’email',
      copied: 'Copié',
    },
    footer: {
      cta: 'Échangeons !',
      copyright: '© 2026 Junhee Lee. Tous droits réservés.',
      tagline: 'Toulouse, France · Vérification numérique & Énergie électrique',
      backTop: 'Haut de page',
    },
    experiences: [
      {
        id: 'samsung-ve',
        logoKey: 'samsung',
        organization: 'Samsung Electronics',
        role: 'Ingénieur Vérification',
        period: 'Fév 2019 – Août 2025',
        duration: '6 ans',
        location: 'Corée du Sud',
        summary: [
          'Maîtrise éprouvée de la conception et de la vérification matérielle numérique (Verilog / SystemVerilog HDL).',
          'Architecture et développement de bancs de test SystemVerilog/Verilog et débogage des défaillances.',
          'Expérience en vérification SoC, Mobile CIS, Auto CIS et IP avec UVM, ainsi qu’en programmation embarquée bas niveau C/C++.',
        ],
      },
      {
        id: 'samsung-intern',
        logoKey: 'samsung',
        organization: 'Samsung Electronics',
        role: 'Concepteur de circuits électroniques (Stage)',
        period: 'Juil 2018 – Sep 2018',
        duration: '3 mois',
        location: 'Corée du Sud',
        summary: ['Expérience en conception d’IP SoC pour TV numérique utilisant Verilog et C.'],
      },
    ],
    education: [
      {
        id: 'toulouse-inp',
        logoKey: 'enseeiht',
        institution: 'Toulouse INP - ENSEEIHT',
        degree: 'Master of Science — Systèmes d’Énergie Électrique',
        period: 'Sep 2026 – En cours',
        location: 'Toulouse, France',
        note: 'Spécialisation en électronique de puissance, automatique et systèmes électriques futurs.',
      },
      {
        id: 'iief-strasbourg',
        logoKey: 'strasbourg',
        institution: 'IIEF Strasbourg (Université de Strasbourg)',
        degree: 'Études de langue française — DUEF B2',
        period: 'Sep 2025 – Juil 2026',
        location: 'Strasbourg, France',
        note: 'Programme intensif de français académique préparant aux études d’ingénieur en France.',
      },
      {
        id: 'hongik',
        logoKey: 'hongik',
        institution: 'Hongik University',
        degree: 'Licence — Génie Électrique et Électronique',
        period: 'Mar 2013 – Fév 2019',
        location: 'Séoul, Corée du Sud',
        note: 'Cours principaux : Automatique, Analyse des réseaux électriques, Électronique physique, Ingénierie des systèmes énergétiques.',
      },
    ],
    languages: [
      {
        id: 'en',
        name: 'Anglais',
        level: 'Avancé',
        credential: 'IELTS Academic : Band 7.0',
        percent: 90,
      },
      {
        id: 'fr',
        name: 'Français',
        level: 'Intermédiaire',
        credential: 'DELF B2',
        percent: 72,
      },
      {
        id: 'kr',
        name: 'Coréen',
        level: 'Langue maternelle',
        credential: 'Natif',
        percent: 100,
      },
    ],
    researchInterests: [
      'Automatique & Commande',
      'Systèmes Énergétiques',
      'Électronique de Puissance & Contrôle',
      'Réseaux Électriques',
    ],
    projectsList: [
      {
        id: 'cis-soc-verification',
        category: 'verification',
        visualType: 'cis',
        tag: 'Vérification',
        title: 'Vérification SoC, Mobile CIS & Auto CIS',
        shortDesc: 'Vérification matérielle numérique complète sur des SoC de capteurs d’image mobiles, automobiles et blocs IP.',
        organization: 'Samsung Electronics',
        duration: 'Fév 2019 – Août 2025',
        role: 'Ingénieur Vérification',
        overview: [
          'Pendant six ans chez Samsung Electronics, vérification de sous-systèmes numériques complexes : SoC, capteurs Mobile CIS, Auto CIS et IP dédiées.',
          'Assurance de la convergence entre spécifications RTL et validation fonctionnelle par le débogage matériel et firmware bas niveau.',
        ],
        sections: [
          {
            heading: 'Périmètre & Architecture',
            body: 'Vérification aux niveaux bloc et système pour les pipelines Mobile CIS et Automotive CIS en Verilog et SystemVerilog HDL.',
          },
          {
            heading: 'Intégration embarquée',
            body: 'Couplage d’environnements de simulation HDL avec du code C/C++ bas niveau pour valider l’interaction matériel/logiciel.',
          },
          {
            heading: 'Points forts appliqués',
            body: 'Débogage structuré des causes racines, intégration technologique transverse et rigueur méthodologique éprouvée.',
          },
        ],
        tools: ['SystemVerilog', 'Verilog HDL', 'UVM', 'C / C++', 'Mobile CIS', 'Auto CIS'],
        logoKey: 'samsung',
      },
      {
        id: 'uvm-testbench',
        category: 'verification',
        visualType: 'uvm',
        tag: 'Vérification',
        title: 'Architecture de bancs de test UVM',
        shortDesc: 'Environnements de vérification SystemVerilog/UVM modulaires pour la génération de stimuli et l’isolation de pannes.',
        organization: 'Samsung Electronics',
        duration: '2019 – 2025',
        role: 'Ingénieur Vérification',
        overview: [
          'Architecture et développement de bancs de test évolutifs en SystemVerilog/Verilog selon la méthodologie UVM.',
          'Optimisation de la reproduction d’erreurs et du débogage sur formes d’onde pour accélérer la résolution d’anomalies.',
        ],
        sections: [
          {
            heading: 'Conception modulaire',
            body: 'Séparation claire des séquences, drivers, moniteurs et scoreboards afin de favoriser la réutilisabilité entre générations de produits.',
          },
          {
            heading: 'Débogage systématique',
            body: 'Analyse des échecs de simulation entre logique RTL et banc de test, avec traçage rigoureux et régressions ciblées.',
          },
        ],
        tools: ['UVM', 'SystemVerilog', 'Verilog HDL', 'Architecture Testbench', 'Vérification IP'],
        logoKey: 'samsung',
      },
      {
        id: 'dtv-soc-design',
        category: 'design',
        visualType: 'dtv',
        tag: 'Conception HW',
        title: 'Conception d’IP SoC TV Numérique',
        shortDesc: 'Expérience pratique en conception RTL et validation C pour des blocs IP SoC de télévision numérique.',
        organization: 'Samsung Electronics (Stage)',
        duration: 'Juil 2018 – Sep 2018',
        role: 'Stagiaire concepteur circuits électroniques',
        overview: [
          'Stage d’ingénieur consacré à la conception d’IP SoC pour TV numérique au sein de Samsung Electronics.',
          'Première expérience industrielle reliant description matérielle Verilog et vérification logicielle en C.',
        ],
        sections: [
          {
            heading: 'Travaux réalisés',
            body: 'Contribution à la conception d’IP SoC TV numérique en Verilog HDL associée à une programmation et validation en C.',
          },
          {
            heading: 'Évolution professionnelle',
            body: 'Ce stage a débouché directement sur un poste permanent d’ingénieur vérification chez Samsung Electronics dès février 2019.',
          },
        ],
        tools: ['Verilog HDL', 'C', 'Digital TV SoC', 'Conception IP'],
        logoKey: 'samsung',
      },
      {
        id: 'electrical-energy-transition',
        category: 'energy',
        visualType: 'energy',
        tag: 'Énergie',
        title: 'Électronique de puissance & Systèmes énergétiques',
        shortDesc: 'Spécialisation de master unissant 6 ans de rigueur numérique à l’électronique de puissance et aux réseaux électriques.',
        organization: 'Toulouse INP - ENSEEIHT',
        duration: 'Sep 2026 – En cours',
        role: 'Étudiant MSc · Electrical Energy System',
        overview: [
          'Poursuite d’un parcours en génie électrique initié à l’Université Hongik, consolidé par le DUEF B2 à Strasbourg.',
          'Intégration du Master of Science Electrical Energy System à Toulouse INP - ENSEEIHT.',
        ],
        sections: [
          {
            heading: 'Socle académique',
            body: 'Fondamentaux solides en automatique, analyse des réseaux électriques, électronique physique et systèmes énergétiques.',
          },
          {
            heading: 'Direction de recherche',
            body: 'Application de la rigueur de vérification semi-conducteur à l’électronique de puissance, à la commande et aux réseaux du futur.',
          },
        ],
        tools: ['Automatique', 'Électronique de puissance', 'Réseaux électriques', 'Systèmes énergétiques'],
        logoKey: 'enseeiht',
      },
    ],
    stackList: [
      {
        id: 'sv',
        name: 'SystemVerilog / Verilog HDL',
        category: 'Conception & Vérification matérielle',
        description:
          'Langages principaux utilisés pendant 6 ans chez Samsung Electronics pour la conception numérique RTL et les bancs de test de vérification.',
        symbol: 'SV',
        group: 'core',
      },
      {
        id: 'uvm',
        name: 'UVM',
        category: 'Universal Verification Methodology',
        description:
          'Méthodologie standard appliquée à la vérification SoC, Mobile CIS, Auto CIS et IP pour garantir des environnements modulaires.',
        symbol: 'UVM',
        group: 'core',
      },
      {
        id: 'cpp',
        name: 'C / C++',
        category: 'Programmation embarquée bas niveau',
        description:
          'Programmation embarquée bas niveau et co-vérification matériel/logiciel pour la validation SoC et le débogage.',
        symbol: 'C++',
        group: 'core',
      },
      {
        id: 'soc',
        name: 'Vérification SoC & CIS',
        category: 'Systèmes semi-conducteurs',
        description:
          'Six années d’expérience industrielle couvrant les SoC, capteurs d’image Mobile CIS, Auto CIS et blocs IP.',
        symbol: 'CIS',
        group: 'core',
      },
      {
        id: 'control',
        name: 'Automatique & Commande',
        category: 'Intérêt de recherche',
        description:
          'Basé sur les cours de théorie du contrôle à Hongik University, orienté vers la commande précise des convertisseurs.',
        symbol: 'CTL',
        group: 'domain',
      },
      {
        id: 'power-elec',
        name: 'Électronique de puissance',
        category: 'Intérêt de recherche',
        description:
          'Cœur de ma transition énergétique reliant la rigueur numérique aux architectures modernes de conversion de puissance.',
        symbol: 'PE',
        group: 'domain',
      },
      {
        id: 'energy-sys',
        name: 'Systèmes & Réseaux électriques',
        category: 'Spécialisation MSc · ENSEEIHT',
        description:
          'Approfondissement en analyse de réseaux, électronique physique et systèmes énergétiques pour les infrastructures électriques futures.',
        symbol: 'EES',
        group: 'domain',
      },
    ],
    cvModalTitle: 'Curriculum Vitae — Junhee Lee',
  },

  kr: {
    statusBadge: '구직 중 · 협업 가능',
    nav: {
      home: '홈',
      about: '소개',
      projects: '프로젝트',
      stack: '기술 스택',
      contact: '연락처',
    },
    actions: {
      downloadCv: 'CV 다운로드',
      previewCv: 'CV 미리보기',
      moreAboutMe: '더 알아보기',
      viewAllProjects: '전체 프로젝트 보기',
      viewAllStack: '전체 기술 보기',
      backToProjects: '프로젝트 목록으로',
      sendMessage: '메시지 보내기',
      openMailClient: '메일 앱 열기',
      close: '닫기',
    },
    deviceModes: {
      desktop: '데스크탑',
      tablet: '태블릿',
      mobile: '모바일',
    },
    hero: {
      greeting: '안녕하세요! 이준희입니다.',
      roleLine: '검증 엔지니어 · 전력 에너지 시스템',
      bio: '삼성전자에서 6년간 디지털 하드웨어 검증 엔지니어로 성장했습니다. 문제 해결과 기술 통합에 강점을 가지고 있으며, 현재 전력전자 및 미래 전력 시스템을 전문으로 하기 위해 에너지 분야로 전환하고 있습니다.',
      location: '프랑스 툴루즈',
    },
    homeSections: {
      recentProjects: '주요 엔지니어링 경력 및 프로젝트',
      careerHighlights: '경력 및 학력',
      experienceTitle: '경력',
      educationTitle: '학력',
      stackTitle: '핵심 역량',
      cvBannerTitle: '이력서 (CV)',
      cvBannerSubtitle: '삼성전자 6년 경력, 학력, 기술 역량이 담긴 한국어 PDF 이력서를 바로 확인하거나 다운로드할 수 있습니다.',
    },
    about: {
      title: '소개',
      paragraphs: [
        '삼성전자에서 6년간 SoC, Mobile CIS, Auto CIS 및 IP 블록의 디지털 하드웨어 설계 및 검증(Verilog / SystemVerilog HDL)을 담당한 검증 엔지니어 이준희입니다.',
        'UVM 기반 테스트벤치 아키텍처 구축, 결함 디버깅, C/C++ 저수준 임베디드 프로그래밍 역량을 바탕으로 현재 프랑스 툴루즈에서 전력전자, 제어공학, 미래 전력 시스템 분야로 전문 영역을 확장하고 있습니다.',
      ],
      educationTitle: '학력',
      experienceTitle: '경력',
      stackTitle: '기술 스택',
      stackSummary:
        'SystemVerilog, Verilog HDL, UVM, C/C++ 임베디드 프로그래밍 등 반도체 검증 역량과 제어이론, 전력계통해석, 전력전자 등 전기공학 기반 지식을 결합하고 있습니다.',
      languagesTitle: '언어',
      researchTitle: '연구 관심 분야',
      cvSectionTitle: '이력서 다운로드',
      cvSectionDesc: 'PDF 이력서를 페이지 내에서 미리 보거나 바로 다운로드할 수 있습니다.',
    },
    projects: {
      title: '엔지니어링 프로젝트 및 케이스',
      subtitle: '6년간의 반도체 검증 실무와 현재 전력 에너지 시스템 전공 과정을 정리했습니다.',
      filters: {
        all: '전체',
        verification: '검증',
        design: '하드웨어 설계',
        energy: '에너지 시스템',
      },
      metaLabels: {
        organization: '소속',
        duration: '기간',
        scope: '분야',
        tools: '핵심 도구 및 기술',
      },
      otherProjects: '다른 프로젝트 보기',
    },
    stack: {
      title: '기술 스택 및 역량',
      subtitle: '실무와 학업을 통해 쌓아온 언어, 검증 방법론, 전력 에너지 공학 분야입니다.',
      coreHeading: '핵심 기술 역량',
      researchHeading: '연구 관심 분야',
      researchIntro: 'Toulouse INP - ENSEEIHT 석사 과정에서 집중하는 전력전자 및 미래 전력 시스템 분야입니다.',
      languagesHeading: '어학 능력',
    },
    contact: {
      title: '연락하기',
      subtitle: '프랑스 및 해외 엔지니어링 포지션, 인턴십, 기술 협업 문의를 환영합니다.',
      formTitle: '메시지 보내기',
      namePlaceholder: '이름',
      emailPlaceholder: '이메일',
      messagePlaceholder: '메시지를 작성해 주세요...',
      contactInfoTitle: '연락처',
      detailsTitle: '위치 및 문서',
      cvLabel: 'CV 다운로드 (KR · PDF)',
      successTitle: '메일 작성 준비 완료',
      successBody: '입력하신 내용이 정리되었습니다. 아래 버튼을 누르면 ljhee54@gmail.com 으로 메일 앱이 열립니다.',
      validationError: '이름, 올바른 이메일 주소, 메시지를 모두 입력해 주세요.',
      copyEmail: '이메일 복사',
      copied: '복사됨',
    },
    footer: {
      cta: '연락하기',
      copyright: '© 2026 Junhee Lee. All rights reserved.',
      tagline: '프랑스 툴루즈 · 디지털 검증 & 전력 에너지 시스템',
      backTop: '맨 위로',
    },
    experiences: [
      {
        id: 'samsung-ve',
        logoKey: 'samsung',
        organization: 'Samsung Electronics (삼성전자)',
        role: 'Verification Engineer (검증 엔지니어)',
        period: '2019년 2월 – 2025년 8월',
        duration: '6년',
        location: '대한민국',
        summary: [
          '디지털 하드웨어 설계 및 검증 (Verilog / SystemVerilog HDL) 실무 역량 보유.',
          'SystemVerilog/Verilog 테스트벤치 설계·개발 및 오류/이슈 디버깅 수행.',
          'UVM 기반 SoC, Mobile CIS, Auto CIS, IP 검증 및 C/C++ 저수준 임베디드 프로그래밍 경험.',
        ],
      },
      {
        id: 'samsung-intern',
        logoKey: 'samsung',
        organization: 'Samsung Electronics (삼성전자)',
        role: 'Electronic Circuit Designer (인턴)',
        period: '2018년 7월 – 2018년 9월',
        duration: '3개월',
        location: '대한민국',
        summary: ['Verilog/C를 활용한 디지털 TV SoC IP 설계 실무 경험.'],
      },
    ],
    education: [
      {
        id: 'toulouse-inp',
        logoKey: 'enseeiht',
        institution: 'Toulouse INP - ENSEEIHT',
        degree: '석사 (MSc) — Electrical Energy System',
        period: '2026년 9월 – 진행 중',
        location: '프랑스 툴루즈',
        note: '전력전자, 제어공학 및 미래 전력 시스템 전공.',
      },
      {
        id: 'iief-strasbourg',
        logoKey: 'strasbourg',
        institution: 'IIEF Strasbourg (스트라스부르 대학교)',
        degree: '프랑스어 연수 과정 — DUEF B2',
        period: '2025년 9월 – 2026년 7월',
        location: '프랑스 스트라스부르',
        note: '프랑스 공학 석사 과정 진학을 위한 집중 프랑스어 과정 수료.',
      },
      {
        id: 'hongik',
        logoKey: 'hongik',
        institution: '홍익대학교 (Hongik University)',
        degree: '학사 — 전기전자공학부',
        period: '2013년 3월 – 2019년 2월',
        location: '대한민국 서울',
        note: '주요 이수 과목: 제어공학, 전력계통해석, 물리전자, 에너지시스템공학.',
      },
    ],
    languages: [
      {
        id: 'en',
        name: '영어 (English)',
        level: '상급',
        credential: 'IELTS Academic: Band 7.0',
        percent: 90,
      },
      {
        id: 'fr',
        name: '프랑스어 (French)',
        level: '중급',
        credential: 'DELF B2',
        percent: 72,
      },
      {
        id: 'kr',
        name: '한국어 (Korean)',
        level: '원어민',
        credential: '모국어',
        percent: 100,
      },
    ],
    researchInterests: [
      '제어공학 (Control Engineering)',
      '에너지 시스템 (Energy System)',
      '전력전자 및 제어 (Power Electronics & Control)',
      '전력 시스템 (Power System)',
    ],
    projectsList: [
      {
        id: 'cis-soc-verification',
        category: 'verification',
        visualType: 'cis',
        tag: '검증',
        title: 'SoC, Mobile CIS & Auto CIS 검증',
        shortDesc: '모바일 및 차량용 이미지 센서 SoC와 IP 블록의 전 주기 디지털 하드웨어 검증.',
        organization: 'Samsung Electronics',
        duration: '2019.02 – 2025.08',
        role: '검증 엔지니어',
        overview: [
          '삼성전자에서 6년간 SoC, 모바일 CMOS 이미지 센서(CIS), 차량용 Auto CIS 및 주요 IP 블록 검증을 수행했습니다.',
          '하드웨어 HDL과 저수준 임베디드 펌웨어 전반을 아우르며 결함을 분석하고 검증을 완료했습니다.',
        ],
        sections: [
          {
            heading: '담당 범위 및 아키텍처',
            body: 'Verilog 및 SystemVerilog HDL을 이용해 Mobile CIS 및 Automotive CIS 파이프라인의 블록/시스템 레벨 검증을 수행했습니다.',
          },
          {
            heading: '임베디드 통합 검증',
            body: 'HDL 시뮬레이션 환경과 C/C++ 저수준 코드를 결합해 하드웨어-소프트웨어 동작을 검증하고 예외 상황을 재현했습니다.',
          },
          {
            heading: '핵심 강점',
            body: '체계적인 근본 원인 디버깅, 유관 부서 간 기술 통합, 6년간 축적된 상용 반도체 검증 프로세스 역량.',
          },
        ],
        tools: ['SystemVerilog', 'Verilog HDL', 'UVM', 'C / C++', 'Mobile CIS', 'Auto CIS'],
        logoKey: 'samsung',
      },
      {
        id: 'uvm-testbench',
        category: 'verification',
        visualType: 'uvm',
        tag: '검증',
        title: 'UVM 테스트벤치 설계 및 디버깅',
        shortDesc: '재사용 가능한 SystemVerilog/UVM 검증 환경 구축 및 체계적 오류 격리.',
        organization: 'Samsung Electronics',
        duration: '2019 – 2025',
        role: '검증 엔지니어',
        overview: [
          'Universal Verification Methodology (UVM) 기반의 확장 가능한 SystemVerilog/Verilog 테스트벤치를 설계하고 개발했습니다.',
          '오류 재현과 파형 디버깅 절차를 체계화해 IP 및 SoC 반복 검증 과정의 이슈 해결 속도를 높였습니다.',
        ],
        sections: [
          {
            heading: '테스트벤치 설계',
            body: '시퀀스, 드라이버, 모니터, 스코어보드를 모듈화해 세대별 제품에 재사용 가능한 검증 환경을 구축했습니다.',
          },
          {
            heading: '체계적 디버깅',
            body: 'RTL 로직과 테스트벤치 계층 전반의 시뮬레이션 오류를 분석하고 타깃 회귀 테스트로 근본 원인을 분리했습니다.',
          },
        ],
        tools: ['UVM', 'SystemVerilog', 'Verilog HDL', 'Testbench Architecture', 'IP Verification'],
        logoKey: 'samsung',
      },
      {
        id: 'dtv-soc-design',
        category: 'design',
        visualType: 'dtv',
        tag: '하드웨어 설계',
        title: '디지털 TV SoC IP 설계',
        shortDesc: 'Verilog 및 C를 활용한 디지털 TV SoC IP 설계 인턴십 경험.',
        organization: 'Samsung Electronics (인턴)',
        duration: '2018.07 – 2018.09',
        role: '전자회로 설계 인턴',
        overview: [
          '삼성전자 인턴십 기간 동안 디지털 TV SoC IP 설계 실무를 수행했습니다.',
          '하드웨어 기술 언어와 소프트웨어 기반 검증 흐름을 연결하는 기초 실무 역량을 다졌습니다.',
        ],
        sections: [
          {
            heading: '수행 내용',
            body: 'Verilog HDL과 C 언어를 결합하여 디지털 TV SoC IP 설계 및 기능 검증에 참여했습니다.',
          },
          {
            heading: '경력 연계',
            body: '이 인턴십 경험을 바탕으로 2019년 2월 삼성전자 정규직 검증 엔지니어로 입사했습니다.',
          },
        ],
        tools: ['Verilog HDL', 'C', 'Digital TV SoC', 'IP Design'],
        logoKey: 'samsung',
      },
      {
        id: 'electrical-energy-transition',
        category: 'energy',
        visualType: 'energy',
        tag: '에너지 시스템',
        title: '전력전자 및 전력 에너지 시스템 전환',
        shortDesc: '6년간의 디지털 검증 역량을 전력전자와 미래 전력계통 분야로 확장하는 석사 과정.',
        organization: 'Toulouse INP - ENSEEIHT',
        duration: '2026.09 – 진행 중',
        role: '석사 과정 · Electrical Energy System',
        overview: [
          '홍익대학교 전기전자공학 학사 기반 위에 스트라스부르 IIEF(DUEF B2) 프랑스어 연수를 거쳤습니다.',
          '현재 툴루즈 INP - ENSEEIHT에서 Electrical Energy System 석사 과정을 밟으며 전력전자 및 미래 전력 시스템을 연구하고 있습니다.',
        ],
        sections: [
          {
            heading: '학문적 기반',
            body: '학부에서 이수한 제어공학, 전력계통해석, 물리전자, 에너지시스템공학이 전문 전환의 탄탄한 토대가 되었습니다.',
          },
          {
            heading: '연구 방향',
            body: '반도체 검증에서 익힌 엄밀한 분석 역량을 제어공학, 전력전자 및 제어, 차세대 전력 시스템 안정성 분야에 접목하고자 합니다.',
          },
        ],
        tools: ['제어공학', '전력전자', '전력 시스템', '에너지 시스템'],
        logoKey: 'enseeiht',
      },
    ],
    stackList: [
      {
        id: 'sv',
        name: 'SystemVerilog / Verilog HDL',
        category: '하드웨어 설계 및 검증',
        description:
          '삼성전자에서 6년간 디지털 하드웨어 설계, RTL 모델링 및 테스트벤치 개발에 활용한 핵심 언어입니다.',
        symbol: 'SV',
        group: 'core',
      },
      {
        id: 'uvm',
        name: 'UVM',
        category: 'Universal Verification Methodology',
        description:
          'SoC, Mobile CIS, Auto CIS 및 IP 검증에서 재사용 가능한 모듈형 검증 환경을 구축하기 위해 활용한 표준 방법론입니다.',
        symbol: 'UVM',
        group: 'core',
      },
      {
        id: 'cpp',
        name: 'C / C++',
        category: '저수준 임베디드 프로그래밍',
        description:
          'SoC 검증, 디지털 TV IP 설계, 디버깅 워크플로를 뒷받침하는 저수준 임베디드 프로그래밍 역량입니다.',
        symbol: 'C++',
        group: 'core',
      },
      {
        id: 'soc',
        name: 'SoC & CIS 검증',
        category: '반도체 시스템',
        description:
          '6년간의 실무로 축적된 System-on-Chip, 모바일/차량용 이미지 센서 및 전용 IP 블록 검증 전문성입니다.',
        symbol: 'CIS',
        group: 'core',
      },
      {
        id: 'control',
        name: '제어공학',
        category: '연구 관심 분야',
        description:
          '홍익대학교 제어공학 이수 경험을 기반으로 전력 변환 및 에너지 시스템의 정밀 제어로 확장하고 있습니다.',
        symbol: 'CTL',
        group: 'domain',
      },
      {
        id: 'power-elec',
        name: '전력전자 및 제어',
        category: '연구 관심 분야',
        description:
          '디지털 제어 검증의 정밀함을 현대 전력 변환 아키텍처에 연결하는 핵심 전환 분야입니다.',
        symbol: 'PE',
        group: 'domain',
      },
      {
        id: 'energy-sys',
        name: '에너지 및 전력 시스템',
        category: 'MSc 전공 · ENSEEIHT',
        description:
          '전력계통해석과 물리전자 지식을 토대로 안정적인 미래 전력 에너지 시스템을 탐구합니다.',
        symbol: 'EES',
        group: 'domain',
      },
    ],
    cvModalTitle: '이력서 (CV) — 이준희',
  },
};
