/**
 * Contenu du portfolio. Les textes sont des clés de traduction
 * (voir public/assets/locales/fr.json et en.json).
 */

export const PROFILE = {
  name: 'Lanwi Vladmir',
  email: 'dev.vladmir@gmail.com',
  photo: 'assets/vladmir.jpg',
  /** Déposer le PDF à cet emplacement pour activer le téléchargement. */
  cv: 'assets/cv/CV-Lanwi-Vladmir.pdf',
  timeZone: 'Africa/Lome',
  links: {
    linkedin: 'https://www.linkedin.com/in/vladmir-gnouyaro-98894b260',
    whatsapp: 'https://wa.me/22893547586',
    /** Laisser vide pour masquer le lien. */
    github: 'https://github.com/vladkernel',
  },
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAV: NavItem[] = [
  { id: 'experience', label: 'nav.experience' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'skills', label: 'nav.skills' },
  { id: 'about', label: 'nav.about' },
  { id: 'contact', label: 'nav.contact' },
];

export interface Experience {
  period: string;
  company: string;
  role: string;
  stack: string[];
  bullets: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    period: 'xp.kernel.period',
    company: 'Kernel',
    role: 'xp.role.engineer',
    stack: ['Angular', 'NestJS', 'Hasura', 'Nx'],
    bullets: ['xp.kernel.b1', 'xp.kernel.b2', 'xp.kernel.b3', 'xp.kernel.b4'],
  },
  {
    period: '2024 — 2025',
    company: 'Dreammore',
    role: 'xp.role.engineer',
    stack: ['Angular', 'REST', 'Responsive'],
    bullets: ['xp.dreammore.b1', 'xp.dreammore.b2', 'xp.dreammore.b3'],
  },
  {
    period: '2024',
    company: 'Freelance',
    role: 'xp.role.webdev',
    stack: ['Angular', 'WordPress'],
    bullets: ['xp.freelance.b1', 'xp.freelance.b2'],
  },
];

export interface Project {
  title: string;
  description: string;
  url: string;
  domain: string;
  image: string;
  year: string;
  tags: string[];
  wide?: boolean;
}

export const PROJECTS: Project[] = [
  {
    title: 'projects.kernel.title',
    description: 'projects.kernel.desc',
    url: 'https://app.hr-kernel.com/customer/signup',
    domain: 'app.hr-kernel.com',
    image: 'assets/projects/kernel.png',
    year: '2025',
    tags: ['Angular', 'NestJS', 'Hasura', 'Nx', 'Firebase'],
    wide: true,
  },
  {
    title: 'projects.asn.title',
    description: 'projects.asn.desc',
    url: 'https://sourire-nf.com/home',
    domain: 'sourire-nf.com',
    image: 'assets/projects/asn.png',
    year: '2024',
    tags: ['Angular', 'projects.tag.donations'],
  },
  {
    title: 'projects.agrovision.title',
    description: 'projects.agrovision.desc',
    url: 'https://agrovisionbe.com/',
    domain: 'agrovisionbe.com',
    image: 'assets/projects/agrovision.png',
    year: '2024',
    tags: ['WordPress', 'projects.tag.showcase'],
  },
];

export interface SkillGroup {
  title: string;
  /** level : 1 à 3 */
  items: { name: string; level: 1 | 2 | 3 }[];
}

export const SKILLS: SkillGroup[] = [
  {
    title: 'skills.front',
    items: [
      { name: 'Angular', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'Tailwind CSS', level: 3 },
      { name: 'Vue.js', level: 2 },
    ],
  },
  {
    title: 'skills.mobile',
    items: [
      { name: 'Flutter', level: 3 },
      { name: 'Dart', level: 3 },
    ],
  },
  {
    title: 'skills.back',
    items: [
      { name: 'NestJS', level: 3 },
      { name: 'Hasura / GraphQL', level: 2 },
      { name: 'Django', level: 2 },
      { name: 'Python', level: 2 },
    ],
  },
  {
    title: 'skills.tools',
    items: [
      { name: 'Nx monorepo', level: 3 },
      { name: 'Git / GitHub', level: 3 },
      { name: 'Claude Code', level: 3 },
      { name: 'Figma', level: 2 },
      { name: 'WordPress', level: 1 },
    ],
  },
];

export const FACTS = [
  { label: 'about.facts.based', value: 'about.facts.basedValue' },
  { label: 'about.facts.experience', value: 'about.facts.experienceValue' },
  { label: 'about.facts.languages', value: 'FR · EN' },
  { label: 'about.facts.remote', value: 'about.facts.remoteValue' },
];
