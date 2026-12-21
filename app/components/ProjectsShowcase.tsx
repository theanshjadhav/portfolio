"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight, Bell, BookOpen, CalendarClock, Cloud, CloudCheck,
  FileCode2, FileText, GitBranch, GitCompare, GitPullRequest,
  ImagePlus, Inbox, MapPin, MessagesSquare, Newspaper, Play, RadioTower,
  RotateCcw, Route, Server, ShieldAlert, Wallet, type LucideIcon,
} from "lucide-react";
import { PROJECTS, type Project } from "../lib/constants";
import FormataDemo from "./FormataDemo";
import styles from "./ProjectsShowcase.module.css";

const filters = [
  ["All projects", "All projects"],
  ["AI", "AI"],
  ["Web App", "Web"],
  ["Mobile App", "Mobile"],
  ["CLI Tool", "Open source / CLI"],
];

interface Preview {
  channel: string;
  theme: string;
  scenes: [LucideIcon, string][];
}

const previews: Record<string, Preview> = {
  PersonalAPI: {
    channel: "INBOX", theme: styles.inbox,
    scenes: [[Inbox, "What’s next today?"], [CalendarClock, "Design review · 2 PM"], [Bell, "Reminder set · 1:50 PM"]],
  },
  "AI Blog Automation Pipeline": {
    channel: "PRESS", theme: styles.press,
    scenes: [[FileText, "Read article URL"], [ImagePlus, "Generate cover art"], [Newspaper, "Publish to WordPress"]],
  },
  "Self-Hosted AI Agents": {
    channel: "CLOUD", theme: styles.cloud,
    scenes: [[Server, "Provision server"], [Cloud, "Deploy agent"], [CloudCheck, "Agent online"]],
  },
  "CI/CD Automation Agent": {
    channel: "BUILD", theme: styles.build,
    scenes: [[GitBranch, "Push to main"], [ShieldAlert, "Risky change detected"], [RadioTower, "Notify reviewer"]],
  },
  "Offbeat Pravasi": {
    channel: "TRAIL", theme: styles.trail,
    scenes: [[Route, "Explore the route"], [MapPin, "Find a hidden stop"], [BookOpen, "Read the local story"]],
  },
  "Syncora Application": {
    channel: "WALLET", theme: styles.wallet,
    scenes: [[Wallet, "Connect wallet"], [MessagesSquare, "Type a transfer"], [CloudCheck, "Payment confirmed"]],
  },
  "PR-Forge": {
    channel: "SHELL", theme: styles.shell,
    scenes: [[GitCompare, "$ git diff main"], [FileCode2, "Format changes"], [GitPullRequest, "PR summary ready"]],
  },
};

function ProjectCard({ project, preview }: { project: Project; preview: Preview }) {
  const [step, setStep] = useState(0);
  const [Icon, text] = preview.scenes[step];
  const replay = step === preview.scenes.length - 1;
  return (
    <article className={`work-card ${styles.card} ${preview.theme}`}>
      <div className={styles.stage}>
        <div className={styles.monitor}>
          <div className={styles.screen}>
            <span className={styles.channel}>{preview.channel}</span>
            <span className={styles.counter}>0{step + 1} / 03</span>
            <div className={styles.landscape} aria-hidden="true" />
            <div className={styles.icon} key={step}>
              <Icon size={42} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <span className={styles.caption} role="status">{text}</span>
          </div>
          <div className={styles.controls}>
            <span className={styles.speaker} />
            <button
              type="button"
              onClick={() => setStep((step + 1) % preview.scenes.length)}
              aria-label={`${replay ? "Replay" : "Advance"} ${project.title} demo`}
            >
              {replay ? <RotateCcw size={12} /> : <Play size={11} fill="currentColor" />}
              {replay ? "Replay" : step ? "Next step" : "Play demo"}
            </button>
          </div>
        </div>
      </div>
      <div className="work-content">
        <div className="work-title">
          <h3>{project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer"
               aria-label={`View ${project.title} source on GitHub`}>
              {project.title} <ArrowUpRight size={16} />
            </a>
          ) : project.title}</h3>
          {project.year && <span>{project.year}</span>}
        </div>
        <p>{project.description}</p>
        <div className="tech-list">
          {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState("All projects");
  const reduced = useReducedMotion();
  const visible = PROJECTS.filter((p) => filter === "All projects" || filter === p.subtitle);
  const featured = visible.find((p) => p.title === "Formata");

  return (
    <section id="projects" className={`section ${styles.showcase}`}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">01 / Projects</span>
          <h2>Selected work<span>.</span></h2>
        </div>
        <a className="text-link" href="https://github.com/theanshjadhav" target="_blank" rel="noreferrer">
          More on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {filter === value && (
              <motion.span className="filter-highlight" layoutId="selected-project-filter"
                transition={{ duration: reduced ? 0 : 0.25, ease: "easeOut" }} />
            )}
            {label}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {featured && <FormataDemo project={featured} />}
        {visible.filter((p) => p !== featured).map((p) => (
          <ProjectCard key={p.title} project={p} preview={previews[p.title]} />
        ))}
      </div>
    </section>
  );
}
