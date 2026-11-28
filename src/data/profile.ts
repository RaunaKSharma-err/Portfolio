export interface Profile {
  name: string;
  greeting: string;
  roles: string[];
  pitch: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  cvUrl: string;
  socials: {
    github: string; // TODO: replace with real GitHub URL
    linkedin: string; // TODO: replace with real LinkedIn URL
  };
  availability: string;
  about: string[];
  stats: { value: number; suffix: string; prefix?: string; label: string }[];
  education: {
    degree: string;
    institution: string;
    faculty: string;
    location: string;
    status: string;
    graduationYear: number;
    coursework: string[];
  };
}

export const profile: Profile = {
  name: 'Raunak Sharma',
  greeting: "Hi, I'm",
  roles: ['Fullstack Developer', 'React Native Developer', 'AI / RAG Engineer'],
  pitch:
    'I design and ship production web apps, cross-platform mobile systems and offline-first AI infrastructure.',
  location: 'Birgunj, Nepal',
  email: 'ritikraunaksharma@gmail.com',
  phone: '+977 9812289303',
  website: 'raunaksharma.lovestoblog.com',
  cvUrl: '/Raunak_Sharma_CV.pdf',
  socials: {
    github: 'https://github.com/raunaksharma', // TODO: replace with real GitHub URL
    linkedin: 'https://linkedin.com/in/raunaksharma', // TODO: replace with real LinkedIn URL
  },
  availability: 'Open to opportunities',
  about: [
    'Fullstack Developer with experience designing production web apps, cross-platform mobile systems and offline-first AI (local RAG with ChromaDB and Ollama).',
    'Two-time NASA Space Apps Global Nominee (Top 1%) and CodeFest Provincial Champion. Experienced in leading organizational digital transformation, optimizing web performance and building accessible software.',
  ],
  stats: [
    { value: 2, prefix: 'x', suffix: '', label: 'NASA Space Apps Global Nominee' },
    { value: 99.9, suffix: '%', label: 'production uptime' },
    { value: 25, suffix: '+', label: 'REST APIs built' },
    { value: 10000, suffix: '+', label: 'annual visitors managed' },
  ],
  education: {
    degree: 'Bachelor of Information Management (BIM)',
    institution: 'Tribhuvan University',
    faculty: 'Faculty of Management',
    location: 'Nepal',
    status: '7th semester (ongoing)',
    graduationYear: 2027,
    coursework: [
      'Data Structures & Algorithms',
      'OOP (Java/C++)',
      'DBMS (RDBMS & SQL)',
      'Web Technology',
      'Software Engineering',
      'Computer Networks',
      'Business Information Systems',
    ],
  },
};
