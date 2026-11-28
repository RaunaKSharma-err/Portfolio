export type ProjectCategory = 'Web' | 'Mobile' | 'AI';

import type { GallerySlide } from '@/components/ui/ProjectCarousel';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  metrics?: { value: string; label: string }[];
  gallery: GallerySlide[];
  demoUrl: string; // TODO: replace with real live demo URL
  githubUrl: string; // TODO: replace with real GitHub repo URL
}

export const projects: Project[] = [
  {
    id: 'mofnet',
    title: 'MofNet',
    subtitle: 'Offline AI Educational Infrastructure',
    description:
      'Fully offline RAG assistant indexing 1,000+ curriculum pages into a Chroma vector database; locally hosted LLM inference via Ollama with sub-2.0s query latency on edge devices with no internet.',
    highlights: [
      'Indexed 1,000+ curriculum pages into a Chroma vector database',
      'Locally hosted LLM inference via Ollama with sub-2.0s query latency',
      'Runs on edge devices with no internet connection',
      'Cross-platform React Native client with an async FastAPI backend',
      'Built for localized mesh network distribution',
    ],
    tech: ['React Native', 'Python', 'FastAPI', 'ChromaDB', 'Ollama'],
    category: 'AI',
    gallery: [
      { title: 'MofNet', caption: 'Offline RAG assistant — home screen', tone: 'teal' },
      { title: 'Vector Search', caption: 'ChromaDB curriculum retrieval', tone: 'indigo' },
      { title: 'Local LLM', caption: 'Ollama inference on edge devices', tone: 'mixed' },
    ],
    metrics: [
      { value: '1,000+', label: 'pages indexed' },
      { value: '<2.0s', label: 'query latency' },
    ],
    demoUrl: '#', // TODO: replace with real live demo URL
    githubUrl: '#', // TODO: replace with real GitHub repo URL
  },
  {
    id: 'soulnet',
    title: 'SoulNet / SafeKid Nepal',
    subtitle: 'Community Safety Mobile Platform',
    description:
      'Cross-platform child safety app with real-time incident reporting, sighting verification and geospatial map visualization.',
    highlights: [
      'Real-time incident reporting and sighting verification',
      'Geospatial map visualization',
      'Supabase Row-Level Security policies',
      'Encrypted database triggers protecting 100% of sensitive user records',
    ],
    tech: ['React Native', 'Expo', 'Supabase', 'PostgreSQL'],
    category: 'Mobile',
    gallery: [
      { title: 'SafeKid Nepal', caption: 'Real-time incident reporting map', tone: 'indigo' },
      { title: 'Sighting Feed', caption: 'Community verification flow', tone: 'teal' },
    ],
    metrics: [
      { value: '100%', label: 'sensitive records protected' },
      { value: 'Real-time', label: 'incident reporting' },
    ],
    demoUrl: '#', // TODO: replace with real live demo URL
    githubUrl: '#', // TODO: replace with real GitHub repo URL
  },
  {
    id: 'airwatch',
    title: 'AirWatch',
    subtitle: 'Global Air Quality Monitoring Platform',
    description:
      'Interactive data visualization dashboard processing live air-quality streams from 50+ global OpenAQ stations. NASA Space Apps Global Nominee for data architecture and global impact potential.',
    highlights: [
      'Processes live air-quality streams from 50+ global OpenAQ stations',
      'Interactive data visualization dashboard',
      'NASA Space Apps Global Nominee for data architecture and global impact potential',
    ],
    tech: ['React', 'Node.js', 'Supabase', 'OpenAQ API'],
    category: 'Web',
    gallery: [
      { title: 'AirWatch', caption: 'Live air-quality dashboard', tone: 'mixed' },
      { title: 'Station Map', caption: '50+ OpenAQ stations worldwide', tone: 'teal' },
      { title: 'Trends', caption: 'Pollutant data visualization', tone: 'indigo' },
    ],
    metrics: [
      { value: '50+', label: 'global stations' },
      { value: 'Nominee', label: 'NASA Space Apps' },
    ],
    demoUrl: '#', // TODO: replace with real live demo URL
    githubUrl: '#', // TODO: replace with real GitHub repo URL
  },
  {
    id: 'town-taskers',
    title: 'Town Taskers Platform',
    subtitle: 'Enterprise Local Services Platform',
    description:
      'Enterprise local services and task management platform: 25+ APIs, 99.9% uptime, 98 Lighthouse score.',
    highlights: [
      '25+ RESTful APIs with JWT authentication and role-based authorization',
      '99.9% uptime across production environments',
      '98 Lighthouse performance score',
      'Dual relational and document data models in PostgreSQL and MongoDB',
    ],
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'MongoDB'],
    category: 'Web',
    gallery: [
      { title: 'Town Taskers', caption: 'Services marketplace — dashboard', tone: 'teal' },
      { title: 'Booking Flow', caption: 'Task assignment and tracking', tone: 'indigo' },
    ],
    metrics: [
      { value: '25+', label: 'REST APIs' },
      { value: '99.9%', label: 'uptime' },
      { value: '98', label: 'Lighthouse score' },
    ],
    demoUrl: '#', // TODO: replace with real live demo URL
    githubUrl: '#', // TODO: replace with real GitHub repo URL
  },
  {
    id: 'oasis-pizza',
    title: 'Oasis Pizza Delivery App',
    subtitle: 'MERN Fullstack Application',
    description:
      'Menu filtering, cart state, real-time checkout UI, 22% lower cart abandonment.',
    highlights: [
      'Dynamic menu filtering and cart state management',
      'Real-time checkout UI',
      'RESTful order processing endpoints',
      '22% lower cart abandonment across 15+ automated test scenarios',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    category: 'Web',
    gallery: [
      { title: 'Oasis Pizza', caption: 'Menu filtering and cart', tone: 'mixed' },
      { title: 'Checkout', caption: 'Real-time order processing UI', tone: 'teal' },
    ],
    metrics: [
      { value: '22%', label: 'lower cart abandonment' },
      { value: '15+', label: 'test scenarios' },
    ],
    demoUrl: '#', // TODO: replace with real live demo URL
    githubUrl: '#', // TODO: replace with real GitHub repo URL
  },
  {
    id: 'ney-website',
    title: 'NEY Website',
    subtitle: 'Nonprofit SEO / JSON-LD Site',
    description:
      'Nonprofit site with +70% organic traffic and automated sign-up workflows.',
    highlights: [
      'Technical SEO with structured JSON-LD schema markup',
      'Search Console indexing, accelerating organic traffic by 70%',
      'Automated program sign-up workflows',
      'Interactive UI elements boosting repeat-engagement by 28%',
    ],
    tech: ['Technical SEO', 'JSON-LD', 'Workflow Automation'],
    category: 'Web',
    gallery: [
      { title: 'NEY Website', caption: 'Nonprofit homepage — 10k+ visitors', tone: 'indigo' },
      { title: 'Sign-up Flow', caption: 'Automated program registration', tone: 'mixed' },
    ],
    metrics: [
      { value: '+70%', label: 'organic traffic' },
      { value: '+28%', label: 'repeat engagement' },
    ],
    demoUrl: '#', // TODO: replace with real live demo URL
    githubUrl: '#', // TODO: replace with real GitHub repo URL
  },
];

export interface Award {
  title: string;
  detail: string;
  year: string;
}

export const awards: Award[] = [
  {
    title: 'NASA Space Apps Challenge',
    detail: 'Global Nominee (Top 1% Worldwide)',
    year: '2024 & 2025',
  },
  {
    title: 'CodeFest Provincial Tech League',
    detail: 'Winner (2024) and 2nd Runner-Up (2025)',
    year: '2024 & 2025',
  },
  {
    title: 'Hult Prize',
    detail: 'Winner, Best Innovative Idea (On-Campus Pitch Competition)',
    year: '2024',
  },
  {
    title: '1st Place, Web Design Competition & Provincial IT Quiz',
    detail: 'Regional Information Technology League',
    year: '2024',
  },
];
