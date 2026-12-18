import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Workflow,
  Github,
  Linkedin,
  Mail,
  Bot,
  Smartphone
} from "lucide-react";

/* ─── Navigation ─── */
export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* ─── Services ─── */
export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    icon: Bot,
    title: "AI agents & search",
    description: "I connect language models to email, calendars and other data so they can answer questions and schedule reminders.",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    description: "I use n8n and webhooks to automate tasks such as publishing articles and routing deployments.",
  },
  {
    icon: Code2,
    title: "Full-stack development",
    description: "I build React and Next.js interfaces backed by REST APIs in NestJS or FastAPI.",
  },
  {
    icon: Smartphone,
    title: "Mobile development",
    description: "I build Flutter apps and connect them to third-party APIs and backend services.",
  },
];

/* ─── Projects ─── */
export interface Project {
  title: string;
  subtitle: string;
  category: string;
  year?: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "PersonalAPI",
    subtitle: "AI",
    category: "MegaHack 6.0",
    description: "I built a system that retrieves emails and calendar events to answer questions about my schedule. An AI agent sends reminders before meetings.",
    tech: ["RAG", "AI agents", "Calendar"],
  },
  {
    title: "AI Blog Automation Pipeline",
    subtitle: "AI",
    category: "Publishing",
    description: "I built an 11-node workflow that takes an article URL, extracts the text, rewrites it with Gemini, generates images and publishes the post to WordPress.",
    tech: ["n8n", "Gemini API", "WordPress REST API"],
    githubUrl: "https://github.com/theanshjadhav/wordpress-automation",
  },
  {
    title: "Self-Hosted AI Agents",
    subtitle: "AI",
    category: "Cloud infrastructure",
    description: "I deployed Hermes Agent and OpenClaw on AWS, Google Cloud and Azure, and managed the deployments with Coolify and Dokploy.",
    tech: ["Hermes Agent", "OpenClaw", "Coolify", "Dokploy"],
  },
  {
    title: "CI/CD Automation Agent",
    subtitle: "AI",
    category: "Edith AI Buildathon",
    description: "I connected GitHub webhooks to an n8n workflow that uses a language model to classify commits, flag risky changes and route deployments.",
    tech: ["GitHub webhooks", "n8n", "LLMs"],
  },
  {
    title: "Offbeat Pravasi",
    subtitle: "Mobile App",
    category: "Development",
    year: "2025",
    description:
      "A vibrant mobile platform for exploring unique travel stories, featuring real-time data and cross-device performance.",
    tech: ["Flutter", "Dart", "Firebase", "Appwrite"],
    liveUrl: "#", // TODO: Replace with actual URL
    githubUrl: "https://github.com/const-nishant/offbeat_pravasi_v2", 
  },
  {
    title: "Syncora Application",
    subtitle: "Mobile App",
    category: "Development",
    year: "2025",
    description:
      "I built a Web3 social platform for MegaHack 5.0 with wallet-based identity and crypto transactions via text.",
    tech: ["Flutter", "Dart", "Firebase", "Appwrite"],
    liveUrl: "#", // TODO: Replace with actual URL
    githubUrl: "https://github.com/const-nishant/syncora_application",
  },
  {
    title: "Formata",
    subtitle: "Web App",
    category: "Development",
    year: "2026",
    description:
      "I built a document storage and verification platform. Each approval changes the document’s state, routes it to the next reviewer and updates its status in real time.",
    tech: ["Next.js", "TypeScript", "Python", "FastAPI"],
    liveUrl: "#", // TODO: Replace with actual URL
    githubUrl: "https://github.com/theanshjadhav/Formata",
  },
  {
    title: "PR-Forge",
    subtitle: "CLI Tool",
    category: "CLI Tool",
    year: "2026",
    description:
      "A Rust CLI tool that generates standardized GitHub PR summaries in markdown format based on branch comparisons.",
    tech: ["Rust"],
    liveUrl: "#", // TODO: Replace with actual URL
    githubUrl: "https://github.com/theanshjadhav/pr-forge",
  },
];

/* ─── Skills ─── */
export interface SkillCategory {
  title: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Dart", "Rust"],
  },
  {
    title: "Frameworks & data",
    skills: ["React", "Next.js", "NestJS", "FastAPI", "Flutter", "MongoDB", "PostgreSQL"],
  },
  {
    title: "AI & automation",
    skills: ["Gemini API", "Claude API", "OpenAI API", "RAG", "n8n", "Webhooks", "Brevo"],
  },
  {
    title: "Cloud & deployment",
    skills: ["AWS", "Google Cloud", "Azure", "Docker", "Coolify", "Dokploy"],
  },
];

/* ─── Social Links ─── */
export interface SocialLink {
  icon: LucideIcon;
  href: string;
  label: string;
}

export const SOCIALS: SocialLink[] = [
  {
    icon: Github,
    href: "https://github.com/theanshjadhav",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/anshjadhav",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:contact@anshjadhav.in",
    label: "Email",
  },
];

/* ─── About Stats ─── */
export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: "1st", label: "VNPS 2026" },
  { value: "2nd", label: "TCS Day 2026" },
  { value: "Finalist", label: "Techblitz 2025" },
];

/* ─── Marquee ─── */
export const MARQUEE_WORDS = [
  "DEVELOPER",
  "DESIGNER",
  "CREATOR",
  "ENGINEER",
  "PROBLEM SOLVER",
];

/* ─── Personal Info ─── */
export const PERSONAL = {
  name: "Ansh Jadhav",
  initials: "AJ",
  role: "AI Full-Stack Developer",
  tagline:
    "Ansh Jadhav builds AI agents, automates deployments and develops full-stack applications with Next.js, NestJS and Python.",
} as const;
