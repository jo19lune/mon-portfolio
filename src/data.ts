export type Language = 'fr' | 'en';
export type Theme = 'dark' | 'light';
export type PageId = 'home' | 'projects' | 'about' | 'contact';
export type SkillGroupId = 'frontend' | 'backend' | 'infrastructure';

export interface NavigationItem {
  id: PageId;
  label: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  impact: string;
}

export interface Skill {
  name: string;
  level: string;
}

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  description: string;
  skills: Skill[];
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  twitter: string;
}

export interface PortfolioCopy {
  meta: {
    siteLabel: string;
    title: string;
  };
  controls: {
    themeToLight: string;
    themeToDark: string;
    language: string;
    resume: string;
    goToPage: string;
  };
  navigation: NavigationItem[];
  home: {
    eyebrow: string;
    name: string;
    role: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
    stats: Array<{ value: string; label: string }>;
  };
  projects: {
    label: string;
    title: string;
    description: string;
    items: Project[];
    openLabel: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    stackTitle: string;
    skillGroups: SkillGroup[];
    methodologyTitle: string;
    methodology: string;
    stats: Array<{ value: string; label: string }>;
  };
  contact: {
    label: string;
    title: string;
    description: string;
    endpointTitle: string;
    networkTitle: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      secureNote: string;
      submit: string;
      mailBodyName: string;
      mailBodyEmail: string;
    };
  };
}

export const pageOrder: PageId[] = ['home', 'projects', 'about', 'contact'];

export const contact: ContactInfo = {
  email: 'joachimloick939@gmail.com',
  linkedin: 'https://linkedin.com/in/loick',
  github: 'https://github.com/jo19lune',
  twitter: 'https://twitter.com/jo.loick',
};

const projectsFr: Project[] = [
  {
    title: 'Nexus Distributed Cluster',
    description:
      'Plateforme de stockage distribué haute disponibilité, pensée pour le traitement parallèle massif et le rééquilibrage automatique des nœuds.',
    tags: ['Go', 'Kubernetes', 'gRPC', 'Redis'],
    link: 'https://github.com/loick/nexus-cluster',
    impact: '99.99% disponibilité',
  },
  {
    title: 'Prism UI Engine',
    description:
      'Design system modulaire pour tableaux de bord complexes, avec composants typés, thèmes dynamiques et rendu basse latence.',
    tags: ['React', 'TypeScript', 'Design System'],
    link: 'https://github.com/loick/prism-ui',
    impact: 'UI réutilisable',
  },
  {
    title: 'Cipher Auth',
    description:
      'Passerelle d’authentification Node.js et PostgreSQL avec MFA, sessions durcies et séparation stricte des secrets.',
    tags: ['Node.js', 'PostgreSQL', 'Security'],
    link: 'https://github.com/loick/cipher-auth',
    impact: 'Sécurité renforcée',
  },
  {
    title: 'Aether Analytics',
    description:
      'Moteur analytique temps réel capable d’absorber des millions d’événements via Kafka et des consommateurs spécialisés.',
    tags: ['Rust', 'Kafka', 'ClickHouse'],
    link: 'https://github.com/loick/aether-analytics',
    impact: 'Temps réel',
  },
];

const projectsEn: Project[] = [
  {
    title: 'Nexus Distributed Cluster',
    description:
      'High-availability distributed storage platform designed for massive parallel processing and automatic node rebalancing.',
    tags: ['Go', 'Kubernetes', 'gRPC', 'Redis'],
    link: 'https://github.com/loick/nexus-cluster',
    impact: '99.99% uptime',
  },
  {
    title: 'Prism UI Engine',
    description:
      'Modular design system for complex dashboards with typed components, dynamic themes, and low-latency rendering.',
    tags: ['React', 'TypeScript', 'Design System'],
    link: 'https://github.com/loick/prism-ui',
    impact: 'Reusable UI',
  },
  {
    title: 'Cipher Auth',
    description:
      'Node.js and PostgreSQL authentication gateway with MFA, hardened sessions, and strict secret isolation.',
    tags: ['Node.js', 'PostgreSQL', 'Security'],
    link: 'https://github.com/loick/cipher-auth',
    impact: 'Hardened security',
  },
  {
    title: 'Aether Analytics',
    description:
      'Real-time analytics engine built to ingest millions of events through Kafka pipelines and custom consumers.',
    tags: ['Rust', 'Kafka', 'ClickHouse'],
    link: 'https://github.com/loick/aether-analytics',
    impact: 'Real-time data',
  },
];

const skillGroupsFr: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces fluides, accessibles et typées.',
    skills: [
      { name: 'React', level: 'Avancé' },
      { name: 'TypeScript', level: 'Avancé' },
      { name: 'UI/UX Design', level: 'Intermédiaire' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs fiables, données structurées et logique métier robuste.',
    skills: [
      { name: 'Node.js', level: 'Avancé' },
      { name: 'GraphQL/REST', level: 'Intermédiaire' },
      { name: 'PostgreSQL/', level: 'Avancé' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    description: 'Déploiements propres, observabilité et scalabilité.',
    skills: [
      { name: 'Docker', level: 'Intermédiaire' },
      { name: 'AWS', level: 'Intermédiaire' },
      { name: 'CI/CD', level: 'Intermédiaire' },
    ],
  },
];

const skillGroupsEn: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Fluid, accessible, and strongly typed interfaces.',
    skills: [
      { name: 'React', level: 'Advanced' },
      { name: 'TypeScript', level: 'Advanced' },
      { name: 'UI/UX Design', level: 'Intermediate' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Reliable APIs, structured data, and robust business logic.',
    skills: [
      { name: 'Node.js', level: 'Advanced' },
      { name: 'GraphQL/REST', level: 'Intermediate' },
      { name: 'PostgreSQL/MySQL', level: 'Advanced' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    description: 'Clean deployments, observability, and scalability.',
    skills: [
      { name: 'Docker', level: 'Intermediate' },
      { name: 'AWS', level: 'Intermediate' },
      { name: 'CI/CD', level: 'Intermediate' },
    ],
  },
];

export const translations: Record<Language, PortfolioCopy> = {
  fr: {
    meta: {
      siteLabel: 'ARCHITECT.IO',
      title: 'Portfolio de Loïck',
    },
    controls: {
      themeToLight: 'Passer en thème clair',
      themeToDark: 'Passer en thème sombre',
      language: 'Changer la langue',
      resume: 'CV',
      goToPage: 'Aller à la section',
    },
    navigation: [
      { id: 'home', label: 'Accueil' },
      { id: 'projects', label: 'Projets' },
      { id: 'about', label: 'À propos' },
      { id: 'contact', label: 'Contact' },
    ],
    home: {
      eyebrow: 'Portfolio full-stack',
      name: 'Loïck',
      role: 'Développeur Full Stack',
      bio: 'Je conçois des produits web fiables, élégants et maintenables, du design d’interface à l’architecture backend.',
      primaryCta: 'Voir les projets',
      secondaryCta: 'Discuter',
      scroll: 'Défiler pour explorer',
      stats: [
        { value: '10+', label: 'ans d’expérience' },
        { value: '45k+', label: 'commits livrés' },
        { value: '100', label: 'score perf visé' },
      ],
    },
    projects: {
      label: 'Réalisations sélectionnées',
      title: 'Ingénierie technique',
      description:
        'Une sélection de systèmes, interfaces et plateformes construits avec une attention particulière à la scalabilité, la clarté et la précision.',
      items: projectsFr,
      openLabel: 'Ouvrir le projet',
    },
    about: {
      title: 'Décoder la complexité.',
      paragraphs: [
        'J’aide les équipes à transformer des problèmes flous en produits numériques solides, lisibles et prêts à évoluer.',
        'Mon terrain préféré se situe entre architecture logicielle, expérience utilisateur et exécution pragmatique.',
        'Chaque décision technique doit servir un objectif clair : livrer vite, sans sacrifier la fiabilité ni la qualité du code.',
      ],
      stackTitle: 'Compétences',
      skillGroups: skillGroupsFr,
      methodologyTitle: 'Méthode',
      methodology:
        'Je commence par clarifier les contraintes, puis je construis des modules simples à tester, documenter et faire évoluer. Le résultat doit rester compréhensible par l’équipe après la livraison.',
      stats: [
        { value: 'API', label: 'conception claire' },
        { value: 'UX', label: 'parcours rapides' },
        { value: 'CI', label: 'livraison maîtrisée' },
      ],
    },
    contact: {
      label: 'Collaborons',
      title: 'Construisons quelque chose de précis.',
      description:
        'Disponible pour des missions full-stack, des refontes techniques et des produits qui méritent une base solide.',
      endpointTitle: 'Contact principal',
      networkTitle: 'Réseau',
      form: {
        name: 'Votre nom',
        email: 'email@adresse.com',
        subject: 'Projet / Collaboration / Bonjour',
        message: 'Décrivez votre besoin...',
        secureNote: 'Préparé pour votre client mail',
        submit: 'Envoyer',
        mailBodyName: 'Nom',
        mailBodyEmail: 'Email',
      },
    },
  },
  en: {
    meta: {
      siteLabel: 'ARCHITECT.IO',
      title: 'Loïck Portfolio',
    },
    controls: {
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      language: 'Change language',
      resume: 'Resume',
      goToPage: 'Go to section',
    },
    navigation: [
      { id: 'home', label: 'Home' },
      { id: 'projects', label: 'Projects' },
      { id: 'about', label: 'About' },
      { id: 'contact', label: 'Contact' },
    ],
    home: {
      eyebrow: 'Full-stack portfolio',
      name: 'Loïck',
      role: 'Full Stack Developer',
      bio: 'I design reliable, elegant, and maintainable web products, from interface craft to backend architecture.',
      primaryCta: 'View projects',
      secondaryCta: 'Let’s talk',
      scroll: 'Scroll to explore',
      stats: [
        { value: '10+', label: 'years experience' },
        { value: '45k+', label: 'commits shipped' },
        { value: '100', label: 'target perf score' },
      ],
    },
    projects: {
      label: 'Selected work',
      title: 'Technical engineering',
      description:
        'A selection of systems, interfaces, and platforms built with strong attention to scalability, clarity, and precision.',
      items: projectsEn,
      openLabel: 'Open project',
    },
    about: {
      title: 'Deciphering complexity.',
      paragraphs: [
        'I help teams turn fuzzy problems into solid digital products that remain readable and ready to evolve.',
        'My favorite ground sits between software architecture, user experience, and pragmatic execution.',
        'Every technical decision should serve a clear goal: ship quickly without sacrificing reliability or code quality.',
      ],
      stackTitle: 'Skills',
      skillGroups: skillGroupsEn,
      methodologyTitle: 'Method',
      methodology:
        'I begin by clarifying constraints, then build modules that are easy to test, document, and evolve. The result should still make sense to the team after delivery.',
      stats: [
        { value: 'API', label: 'clear design' },
        { value: 'UX', label: 'fast flows' },
        { value: 'CI', label: 'controlled delivery' },
      ],
    },
    contact: {
      label: 'Collaborate',
      title: 'Let’s build something precise.',
      description:
        'Available for full-stack missions, technical redesigns, and products that deserve a strong foundation.',
      endpointTitle: 'Primary endpoint',
      networkTitle: 'Network',
      form: {
        name: 'Your name',
        email: 'email@address.com',
        subject: 'Project / Collaboration / Hello',
        message: 'Describe your needs...',
        secureNote: 'Prepared for your mail client',
        submit: 'Send',
        mailBodyName: 'Name',
        mailBodyEmail: 'Email',
      },
    },
  },
};
