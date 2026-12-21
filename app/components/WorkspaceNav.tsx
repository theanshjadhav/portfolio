"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const navigation = ["Projects", "Experience", "Services", "Skills", "About"];

export function Wordmark() {
  return (
    <a className="wordmark" href="#home" aria-label="Ansh Jadhav home">
      <svg width="35" height="32" viewBox="0 0 12 11" aria-hidden="true">
        <path fill="currentColor" d="M2 0h1v1H2zm7 0h1v1H9zM3 1h1v1H3zm5 0h1v1H8zM2 3h2V2h4v1h2v1h1v1h1v4h-2V8H9v2H7V8H5v2H3V8H2v1H0V5h1V4h1z"/>
        <path fill="var(--bg)" d="M3 5h2v2H3zm4 0h2v2H7z"/>
      </svg>
      ansh<span>.</span>
    </a>
  );
}

export default function WorkspaceNav() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section"));
    const update = () => {
      const active = sections.find((section) => section.getBoundingClientRect().bottom > 150);
      setCurrent(active?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <nav className="nav-shell" aria-label="Main navigation">
        <div onClick={() => setOpen(false)}><Wordmark /></div>
        <div className="desktop-links">
          {navigation.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`}
              aria-current={current === label.toLowerCase() ? "location" : undefined}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => {
              setDark(!dark);
              document.documentElement.dataset.theme = dark ? "light" : "dark";
            }}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <motion.a className="button button-small nav-contact" href="#contact"
            style={{ x, y }}
            onPointerMove={(event) => {
              if (reduced || event.pointerType !== "mouse") return;
              const rect = event.currentTarget.getBoundingClientRect();
              x.set((event.clientX - rect.left - rect.width / 2) * .14);
              y.set((event.clientY - rect.top - rect.height / 2) * .2);
            }}
            onPointerLeave={() => { x.set(0); y.set(0); }}
          >
            Let’s talk <ArrowUpRight size={15} />
          </motion.a>
          <button ref={toggle} className="icon-button menu-button"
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
        <nav id="mobile-navigation" className="mobile-links" aria-label="Mobile navigation">
          {[...navigation, "Contact"].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}>
              {label}<ArrowUpRight size={16} />
            </a>
          ))}
        </nav>
      )}
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
