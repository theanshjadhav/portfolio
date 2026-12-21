import { ArrowDown, ArrowUpRight, Keyboard, Mail } from "lucide-react";
import { SERVICES, SOCIALS } from "../lib/constants";
import StudioArt from "./StudioArt";
import Contact from "./Contact";
import WorkspaceNav, { Wordmark } from "./WorkspaceNav";
import ProjectsShowcase from "./ProjectsShowcase";
import Career from "./Career";
import SkillsDesk from "./SkillsDesk";
import Bio from "./Bio";

export default function Portfolio() {
  return (
    <>
      <WorkspaceNav />
      <main id="main">
        <section id="home" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="intro-line">
                <span aria-hidden="true">&lt;/&gt;</span> AI Full-Stack Developer
              </div>
              <h1>
                Ansh
                <svg className="hero-spark" viewBox="0 0 90 80" aria-hidden="true">
                  <path d="M46 3Q46 37 76 41Q44 44 43 76Q40 46 9 43Q39 37 46 3Z" stroke="#191925" strokeWidth="3" fill="#ff915b" />
                  <path d="M75 4v19m-10-9h20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <br />
                <span>Jadhav.</span>
              </h1>
              <p className="hero-description">
                I build AI agents and full-stack apps that search your inbox,
                publish articles and flag risky deployments.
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
              </div>
            </div>
            <div className="workspace-art">
              <StudioArt />
              <span className="desk-hint">
                <Keyboard size={16} /> Tap the screen or try the keys
              </span>
            </div>
            <div className="hero-bottom">
              <span><i className="status-dot" /> Open to opportunities</span>
              <a href="#projects">
                Scroll to explore <ArrowDown size={14} />
              </a>
            </div>
          </div>
        </section>
        <ProjectsShowcase />
        <Career />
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
        <SkillsDesk />
        <Bio />
        <Contact />
      </main>
      <footer className="site-footer">
        <Wordmark />
        <span>© {new Date().getFullYear()} Ansh Jadhav</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
