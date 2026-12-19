"use client";
import { useState } from "react";
import {
  Asterisk,
  ArrowDown,
  CalendarSearch,
  Cloud,
  GitBranch,
  Newspaper,
  ArrowUpRight,
  Code2,
  Layers,
  Mail,
  Menu,
  Moon,
  Mountain,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import {
  PROJECTS,
  SERVICES,
  SKILL_CATEGORIES,
  SOCIALS,
  STATS,
} from "../lib/constants";
import { motion, useReducedMotion } from "framer-motion";
import FormataDemo from "./FormataDemo";
import ProjectScreen from "./ProjectScreen";
import StudioArt from "./StudioArt";
import Contact from "./Contact";

const navigation = ["Projects", "Experience", "Services", "Skills", "About"];
const artwork: Record<string, Omit<React.ComponentProps<typeof ProjectScreen>, "cat">> = {
  "PersonalAPI": { icon: CalendarSearch, label: "PersonalAPI", steps: ["Inbox searched", "Meeting found", "Reminder set"] },
  "AI Blog Automation Pipeline": { icon: Newspaper, label: "Blog pipeline", steps: ["Article imported", "Image generated", "Post published"] },
  "Self-Hosted AI Agents": { icon: Cloud, label: "AI agents", steps: ["Server ready", "Agent deployed", "Health check passed"] },
  "CI/CD Automation Agent": { icon: GitBranch, label: "CI/CD agent", steps: ["Push received", "Risk detected", "Review requested"] },
  "Offbeat Pravasi": { icon: Mountain, label: "Offbeat Pravasi", steps: ["Trail discovered", "Story saved", "Devices synced"] },
  "Syncora Application": { icon: Layers, label: "Syncora", steps: ["Wallet connected", "Identity verified", "Transfer sent"] },
  "PR-Forge": { icon: Terminal, label: "PR-Forge", steps: ["Branches compared", "Diff parsed", "Summary ready"] },
};
const featured = PROJECTS.find((project) => project.title === "Formata");

export default function Portfolio() {
  const reduced = useReducedMotion();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All projects");
  function toggleTheme() {
    setDark(!dark);
    document.documentElement.dataset.theme = dark ? "light" : "dark";
  }
  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#home">
            ansh<span>.</span>
          </a>
          <div className="desktop-links">
            {navigation.map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="button button-small nav-contact" href="#contact">
              Let’s talk <ArrowUpRight size={15} />
            </a>
            <button
              className="icon-button menu-button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </nav>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-links"
            aria-label="Mobile navigation"
          >
            {[...navigation, "Contact"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={() => setOpen(false)}
              >
                {label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">
        <section id="home" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-inner">
            <div className="intro-line">
              <Asterisk className="wave" size={28} strokeWidth={3} aria-hidden="true" />
              Hi, I’m Ansh Jadhav
            </div>
            <h1>
              AI Full-Stack
              <br />
              <span>Developer.</span>
            </h1>
            <p className="hero-description">
              I build AI agents and full-stack apps that answer questions from your inbox, publish articles and flag risky deployments.
            </p>
            <div className="hero-actions">
              <a className="button" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-outline" href="#contact">
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                >
                  <s.icon size={19} />
                </a>
              ))}
              <span className="social-divider" />
              <span>Find me online</span>
            </div>
            <StudioArt />
            <div className="hero-bottom">
              <span>
                <i className="status-dot" /> Open to opportunities
              </span>
              <a href="#projects">
                Scroll to explore <ArrowDown size={14} />
              </a>
            </div>
          </div>
        </section>
        <section id="projects" className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 / Projects</span>
              <h2>
                Selected work<span>.</span>
              </h2>
            </div>
            <a
              className="text-link"
              href="https://github.com/theanshjadhav"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {["All projects", "AI", "Web App", "Mobile App", "CLI Tool"].map(
              (item) => (
                <button
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {filter === item && (
                    <motion.span
                      className="filter-highlight"
                      layoutId="selected-project-filter"
                      transition={{ duration: reduced ? 0 : 0.25, ease: "easeOut" }}
                    />
                  )}
                  {item === "All projects" || item === "AI"
                    ? item
                    : item === "Web App"
                      ? "Web"
                      : item === "Mobile App"
                        ? "Mobile"
                        : "Open source / CLI"}
                </button>
              ),
            )}
          </div>
          <div className="projects-grid">
            {featured && (filter === "All projects" || filter === featured.subtitle) && (
              <FormataDemo project={featured} />
            )}
            {PROJECTS.map((p, i) => {
              if (p === featured) return null;
              if (filter !== "All projects" && filter !== p.subtitle)
                return null;
              const Art = p.githubUrl ? "a" : "div";
              return (
                <article className="work-card" key={p.title}>
                  <Art
                    className={`project-art art-${i % 4}`}
                    {...(p.githubUrl ? {
                      href: p.githubUrl,
                      target: "_blank",
                      rel: "noreferrer",
                      "aria-label": `Explore ${p.title} source on GitHub`,
                    } : { "aria-hidden": true })}
                  >
                    <span className="art-category">{p.subtitle}</span>
                    {p.githubUrl && <ArrowUpRight className="art-external" size={18} />}
                    {artwork[p.title] && (
                      <ProjectScreen {...artwork[p.title]} cat={i % 2 === 1} />
                    )}
                    <span className="art-detail">{p.category}</span>
                  </Art>
                  <div className="work-content">
                    <div className="work-title">
                      <h3>
                        {p.githubUrl ? (
                          <a href={p.githubUrl} target="_blank" rel="noreferrer">
                            {p.title}
                          </a>
                        ) : p.title}
                      </h3>
                      {p.year && <span>{p.year}</span>}
                    </div>
                    <p>{p.description}</p>
                    <div className="tech-list">
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="experience" className="section section-bordered">
          <span className="eyebrow">02 / Experience</span>
          <h2>Internships<span>.</span></h2>
          <article className="placement">
            <div>
              <h3>Surfboard Ventures</h3>
              <p>Mumbai · Jun 2025 – Oct 2026</p>
            </div>
            <div>
              <h3>Full Stack Web Development Intern</h3>
              <p>I built web apps with Next.js, NestJS and MongoDB, integrated REST APIs and set up deployment pipelines to reduce manual release work.</p>
            </div>
          </article>
          <article className="placement">
            <div>
              <h3>EDBA Academy</h3>
              <p>Virar · Jun – Jul 2024</p>
            </div>
            <div>
              <h3>Mobile App Development Intern</h3>
              <p>I connected Flutter and Dart features to third-party APIs and backend services.</p>
            </div>
          </article>
        </section>
        <section id="services" className="section section-bordered">
          <div className="section-heading">
            <div>
              <span className="eyebrow">03 / Services</span>
              <h2>
                What I can help with<span>.</span>
              </h2>
            </div>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <article className="service" key={s.title}>
                <div className="service-icon">
                  <s.icon size={22} strokeWidth={1.5} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="section section-bordered">
          <div className="section-heading">
            <div>
              <span className="eyebrow">04 / Skills</span>
              <h2>
                My everyday toolkit<span>.</span>
              </h2>
            </div>
            <Code2 size={32} strokeWidth={1} />
          </div>
          <div className="skill-groups">
            {SKILL_CATEGORIES.map((c) => (
              <div className="skill-group" key={c.title}>
                <h3>{c.title}</h3>
                <div className="skill-list">
                  {c.skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="about" className="section section-bordered about-section">
          <div>
            <span className="eyebrow">05 / About</span>
            <h2>
              Education &amp; awards<span>.</span>
            </h2>
            <h3 className="about-signature">B.E. in Computer Engineering</h3>
            <p className="about-role">
              Vidyavardini’s College of Engineering and Technology (VCET)
              <br />Third year · Expected 2028
            </p>
            <h3 className="about-signature">Diploma in Computer Engineering</h3>
            <p className="about-role">
              VIVA College of Diploma Engineering and Technology
              <br />2022–2025
            </p>
          </div>
          <div className="about-copy">
            <p>At the VNPS 2026 National Project Showcase, our team won first prize for an AI tool that checks nutrition labels against Open Food Facts. It explains ingredients and tailors summaries to each person’s age and BMI.</p>
            <p>We took second place at the TCS Day Hackathon 2026 with a tool that screens internship emails and PDFs for mismatched sender domains and payment requests.</p>
            <p>I was a finalist in the Techblitz 2025 UI Design Challenge. At Codeverse 3.0, I built an ML tool that detects duplicates and structural errors in datasets.</p>
            <dl className="stats">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#home">
          ansh<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Ansh Jadhav</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
