export type ProjectCategory = "Web" | "Mobile" | "AI";

import type { GallerySlide } from "@/components/ui/ProjectCarousel";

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
    id: "mofnet",
    title: "MofNet",
    subtitle: "Offline AI Educational Infrastructure",
    description:
      "Fully offline RAG assistant indexing 1,000+ curriculum pages into a Chroma vector database; locally hosted LLM inference via Ollama with sub-2.0s query latency on edge devices with no internet.",
    highlights: [
      "Indexed 1,000+ curriculum pages into a Chroma vector database",
      "Locally hosted LLM inference via Ollama with sub-2.0s query latency",
      "Runs on edge devices with no internet connection",
      "Cross-platform React Native client with an async FastAPI backend",
      "Built for localized mesh network distribution",
    ],
    tech: ["React Native", "Python", "FastAPI", "ChromaDB", "Ollama"],
    category: "AI",
    gallery: [
      {
        title: "MofNet",
        caption: "Offline RAG assistant — home screen",
        tone: "teal",
        src: "/mfn.png",
      },
      {
        title: "Local LLM",
        caption: "Ollama inference on edge devices",
        tone: "mixed",
        src: "/mfn1.png",
      },
    ],
    metrics: [
      { value: "1,000+", label: "pages indexed" },
      { value: "<2.0s", label: "query latency" },
    ],
    demoUrl:
      "https://drive.google.com/file/d/1pxkKS_28EMvJPgLuq7mv7dLJdyyaWxlt/view?usp=sharing",
    githubUrl: "https://github.com/RaunaKSharma-err/MofNet",
  },
  {
    id: "soulnet",
    title: "SoulNet",
    subtitle: "Community Safety Mobile Platform",
    description:
      "Cross-platform child safety app with real-time incident reporting, sighting verification and geospatial map visualization.",
    highlights: [
      "Real-time incident reporting and sighting verification",
      "Geospatial map visualization",
      "Supabase Row-Level Security policies",
      "Encrypted database triggers protecting 100% of sensitive user records",
    ],
    tech: ["React Native", "Expo", "Supabase", "PostgreSQL"],
    category: "Mobile",
    gallery: [
      {
        title: "Reporting Feed",
        caption: "Real-time incident reporting map",
        tone: "indigo",
        src: "/SN1.png",
      },
      {
        title: "Sighting Feed",
        caption: "Community verification flow",
        tone: "teal",
        src: "/SN2.png",
      },
    ],
    metrics: [
      { value: "100%", label: "sensitive records protected" },
      { value: "Real-time", label: "incident reporting" },
    ],
    demoUrl:
      "https://drive.google.com/file/d/1rFxsfYcq9qjgzS15MFv3Cd5N6qB8MnKp/view?usp=sharing",
    githubUrl: "https://github.com/RaunaKSharma-err/SoulNet",
  },
  // {
  //   id: "airwatch",
  //   title: "AirWatch",
  //   subtitle: "Global Air Quality Monitoring Platform",
  //   description:
  //     "Interactive data visualization dashboard processing live air-quality streams from 50+ global OpenAQ stations. NASA Space Apps Global Nominee for data architecture and global impact potential.",
  //   highlights: [
  //     "Processes live air-quality streams from 50+ global OpenAQ stations",
  //     "Interactive data visualization dashboard",
  //     "NASA Space Apps Global Nominee for data architecture and global impact potential",
  //   ],
  //   tech: ["React", "Node.js", "Supabase", "OpenAQ API"],
  //   category: "Web",
  //   gallery: [
  //     {
  //       title: "AirWatch",
  //       caption: "Live air-quality dashboard",
  //       tone: "mixed",
  //     },
  //     {
  //       title: "Station Map",
  //       caption: "50+ OpenAQ stations worldwide",
  //       tone: "teal",
  //     },
  //     {
  //       title: "Trends",
  //       caption: "Pollutant data visualization",
  //       tone: "indigo",
  //     },
  //   ],
  //   metrics: [
  //     { value: "50+", label: "global stations" },
  //     { value: "Nominee", label: "NASA Space Apps" },
  //   ],
  //   demoUrl: "https://nasaspaceapp-frontend-t7bg.onrender.com/",
  //   githubUrl: "https://github.com/RaunaKSharma-err/NasaSpaceApp_2025",
  // },
  {
    id: "oasis-pizza",
    title: "Oasis Pizza Delivery App",
    subtitle: "MERN Fullstack Application",
    description:
      "Menu filtering, cart state, real-time checkout UI, 22% lower cart abandonment.",
    highlights: [
      "Dynamic menu filtering and cart state management",
      "Real-time checkout UI",
      "RESTful order processing endpoints",
      "22% lower cart abandonment across 15+ automated test scenarios",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    category: "Web",
    gallery: [
      {
        title: "Oasis Pizza",
        caption: "Menu filtering and cart",
        tone: "mixed",
        src: "/p.png"
      },
      {
        title: "Checkout",
        caption: "Real-time order processing UI",
        tone: "teal",
        src: "/p2.png"
      },
      {
        title: "Checkout",
        caption: "Real-time order processing UI",
        tone: "teal",
        src: "/p1.png"
      },
      {
        title: "Checkout",
        caption: "Real-time order processing UI",
        tone: "teal",
        src: "/p3.png"
      },
      {
        title: "Checkout",
        caption: "Real-time order processing UI",
        tone: "teal",
        src: "/p4.png"
      },
      {
        title: "Checkout",
        caption: "Real-time order processing UI",
        tone: "teal",
        src: "/p5.png"
      },
    ],
    metrics: [
      { value: "22%", label: "lower cart abandonment" },
      { value: "15+", label: "test scenarios" },
    ],
    demoUrl: "https://pizzahuboibsip.netlify.app/",
    githubUrl:
      "https://github.com/RaunaKSharma-err/OIBSIP/tree/main/WebDevelopmentAndDesigning-Level3-Task1-Pizza-Delivery-Full-Stack-Application",
  },
];

export interface Award {
  title: string;
  detail: string;
  year: string;
}

export const awards: Award[] = [
  {
    title: "NASA Space Apps Challenge",
    detail: "Global Nominee (Top 1% Worldwide)",
    year: "2024 & 2025",
  },
  {
    title: "CodeFest Provincial Tech League",
    detail: "Winner (2024) and 2nd Runner-Up (2025)",
    year: "2024 & 2025",
  },
  {
    title: "Hult Prize",
    detail: "Winner, Best Innovative Idea (On-Campus Pitch Competition)",
    year: "2024",
  },
  {
    title: "1st Place, Web Design Competition & Provincial IT Quiz",
    detail: "Regional Information Technology League",
    year: "2024",
  },
];
