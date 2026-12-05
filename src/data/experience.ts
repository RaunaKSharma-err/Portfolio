export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  bullets: { text: string; highlight?: string }[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: 'town-taskers',
    role: 'Full-Stack Developer',
    company: 'Town Taskers Sewa & Solutions Pvt. Ltd.',
    location: 'Birgunj, Nepal',
    startDate: 'Mar 2024',
    endDate: 'Nov 2025',
    current: false,
    description: 'Enterprise local services and task management platform.',
    bullets: [
      {
        text: 'Architected and deployed the platform using Next.js (App Router), React and Node.js with ',
        highlight: '99.9% uptime across production environments',
      },
      {
        text: 'Engineered ',
        highlight: '25+ RESTful APIs',
        },
      {
        text: 'Implemented JWT authentication, role-based authorization and schema validation, driving customer retention up by ',
        highlight: '32%',
      },
      {
        text: 'Optimized SSR/SSG rendering and database access, cutting initial page loads from ',
        highlight: '3.2s to 1.1s',
      },
      {
        text: 'Achieved a ',
        highlight: '98 Lighthouse performance score',
      },
      {
        text: 'Designed dual relational and document data models in PostgreSQL and MongoDB for efficient multi-tenant transaction logging.',
      },
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'MongoDB', 'JWT', 'SSR/SSG'],
  },
  {
    id: 'ney',
    role: 'IT Head & Digital Strategy Lead',
    company: 'Nepal Emerging Youth (NEY)',
    location: 'Remote/Nepal',
    startDate: 'Aug 2025',
    endDate: 'Present',
    current: true,
    description: 'Nonprofit youth empowerment and social leadership organization.',
    bullets: [
      {
        text: 'Direct the full technical lifecycle, web infrastructure and digital presence serving ',
        highlight: '10,000+ annual visitors',
      },
      {
        text: 'Executed technical SEO, structured JSON-LD schema markup and Search Console indexing, accelerating organic search traffic by ',
        highlight: '70%',
      },
      {
        text: 'Implemented automated program sign-up workflows and interactive UI elements, boosting community repeat-engagement by ',
        highlight: '28%',
      },
    ],
    tech: ['Technical SEO', 'JSON-LD', 'Google Search Console', 'Workflow Automation', 'UI/UX'],
  },
  {
    id: 'oasis',
    role: 'Web Development & Design Intern',
    company: 'Oasis Remote',
    location: 'Remote',
    startDate: 'Oct 2025',
    endDate: 'Nov 2025',
    current: false,
    description: 'Full-stack software engineering internship.',
    bullets: [
      {
        text: 'Designed and built a production-grade MERN pizza delivery web app with dynamic menu filtering, cart state management and real-time checkout UI.',
      },
      {
        text: 'Integrated RESTful order processing endpoints, reducing cart abandonment by ',
        highlight: '22% across 15+ automated test scenarios',
      },
      {
        text: 'Resolved ',
        highlight: '35+ UI/UX and accessibility issues',
        },
      {
        text: 'Lowered asset bundle sizes by ',
        highlight: '30%',
      },
      {
        text: 'Improved load times by ',
        highlight: '40%',
      },
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs', 'Accessibility'],
  },
  
];

export const leadership = {
  title: 'Leadership & Community',
  body: 'Active volunteer and technical advisor for local youth development initiatives across Madhesh Province; conducted workshops on web development basics, Git and open-source contributions for junior CS and management students.',
};
