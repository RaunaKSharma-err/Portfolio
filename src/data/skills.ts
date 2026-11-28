export type SkillCategory =
  | 'Languages'
  | 'Frontend & Mobile'
  | 'Backend & Cloud'
  | 'Databases'
  | 'Applied AI & Data'
  | 'Tools & Practices';

export interface Skill {
  name: string;
  category: SkillCategory;
}

export const skillCategories: SkillCategory[] = [
  'Languages',
  'Frontend & Mobile',
  'Backend & Cloud',
  'Databases',
  'Applied AI & Data',
  'Tools & Practices',
];

export const skills: Skill[] = [
  { name: 'TypeScript', category: 'Languages' },
  { name: 'JavaScript (ES6+)', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'C++', category: 'Languages' },
  { name: 'C#', category: 'Languages' },
  { name: 'HTML5', category: 'Languages' },
  { name: 'CSS3', category: 'Languages' },
  { name: 'React.js', category: 'Frontend & Mobile' },
  { name: 'React Native', category: 'Frontend & Mobile' },
  { name: 'Expo', category: 'Frontend & Mobile' },
  { name: 'Next.js (App Router)', category: 'Frontend & Mobile' },
  { name: 'Tailwind CSS', category: 'Frontend & Mobile' },
  { name: 'Redux', category: 'Frontend & Mobile' },
  { name: 'State Management', category: 'Frontend & Mobile' },
  { name: 'Node.js', category: 'Backend & Cloud' },
  { name: 'Express.js', category: 'Backend & Cloud' },
  { name: 'FastAPI', category: 'Backend & Cloud' },
  { name: 'Django', category: 'Backend & Cloud' },
  { name: 'RESTful APIs', category: 'Backend & Cloud' },
  { name: 'Supabase', category: 'Backend & Cloud' },
  { name: 'Firebase', category: 'Backend & Cloud' },
  { name: 'Vercel', category: 'Backend & Cloud' },
  { name: 'cPanel', category: 'Backend & Cloud' },
  { name: 'PostgreSQL', category: 'Databases' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'ChromaDB (Vector DB)', category: 'Databases' },
  { name: 'Relational & Document Schema Design', category: 'Databases' },
  { name: 'Retrieval-Augmented Generation (RAG)', category: 'Applied AI & Data' },
  { name: 'Local LLM Pipelines (Ollama)', category: 'Applied AI & Data' },
  { name: 'Embeddings', category: 'Applied AI & Data' },
  { name: 'NumPy', category: 'Applied AI & Data' },
  { name: 'Pandas', category: 'Applied AI & Data' },
  { name: 'Git/GitHub', category: 'Tools & Practices' },
  { name: 'System Architecture', category: 'Tools & Practices' },
  { name: 'Web SEO Optimization', category: 'Tools & Practices' },
  { name: 'Core Web Vitals', category: 'Tools & Practices' },
  { name: 'WCAG Accessibility', category: 'Tools & Practices' },
];

export const currentlyWorkingWith = ['Next.js', 'React Native', 'FastAPI', 'Ollama', 'Supabase'];

export interface WorkPrinciple {
  title: string;
  description: string;
}

export const workPrinciples: WorkPrinciple[] = [
  {
    title: 'Performance-first',
    description: 'SSR/SSG strategies, bundle discipline and Core Web Vitals budgets on every build.',
  },
  {
    title: 'Accessible by default',
    description: 'WCAG AA contrast, semantic landmarks, keyboard paths and reduced-motion support.',
  },
  {
    title: 'Secure APIs',
    description: 'JWT auth, role-based authorization and schema validation on every endpoint.',
  },
  {
    title: 'Offline-first AI',
    description: 'Local RAG pipelines with ChromaDB and Ollama that work without internet.',
  },
];
