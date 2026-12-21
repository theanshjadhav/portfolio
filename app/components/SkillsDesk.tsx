"use client";

import { useState } from "react";
import { SKILL_CATEGORIES } from "../lib/constants";
import styles from "./SkillsDesk.module.css";

function Books() {
  return (
    <>
      <path d="M27 89h125l-9 11H21z" fill="#c5bca9" />
      <path d="M144 79H33c-15 0-15 23 0 23h111" fill="#fffcf5" />
      <path d="M148 78H33c-16 0-16 24 0 24h115" strokeWidth="6" stroke="#191925" />
      <path d="M148 78H33c-16 0-16 24 0 24h115" strokeWidth="3" stroke="#ff8652" />
      <path d="M40 86h93m-97 7h68m10 0h25" stroke="#c5bca9" strokeWidth="2" />
      <path d="M48 57h94a10 10 0 0 1 0 20H48z" fill="#304cea" />
      <path d="M52 58h50v18H52zm63 0h8v18h-8z" fill="#fff3cd" />
      <path d="m67 63-5 4 5 4m22-8 5 4-5 4m-9-10-5 12" strokeWidth="2.5" />
      <g transform="rotate(-9 138 54)">
        <rect x="28" y="27" width="107" height="28" rx="6" fill="#ffcf59" />
        <path d="M121 28v26M43 28v26M55 40h37" />
        <path d="M105 35v12m-6-6h12" />
      </g>
      <path d="M118 86v25l7-6 7 6V86Z" fill="#ff8652" />
    </>
  );
}

function Disk() {
  return (
    <>
      <g transform="rotate(10 105 95)">
        <rect x="55" y="18" width="88" height="85" rx="7" fill="#304cea" />
        <path d="M86 23h44v30H86z" fill="#bdc9fb" />
        <path d="M119 29v15" strokeWidth="6" />
      </g>
      <g transform="rotate(-6 87 90)">
        <path d="M43 18h73l13 13v66q0 6-6 6H43q-6 0-6-6V24q0-6 6-6Z" fill="#ff8652" />
        <path d="M56 18h52v28H56z" fill="#c8d1ed" />
        <path d="M89 23h10v17H89z" fill="#191925" />
        <rect x="50" y="57" width="66" height="46" rx="4" fill="#fffcf5" />
        <path d="M50 92h66v11H50z" fill="#ffcf59" />
        <path d="M60 68h29m-29 9h18m19-10 7 7-7 7" />
        <path d="M43 94h1m78 0h1" strokeWidth="4" />
      </g>
    </>
  );
}

function Robot() {
  return (
    <>
      <path d="M90 35V18" />
      <circle cx="90" cy="14" r="7" fill="#ff8652" />
      <rect x="61" y="74" width="58" height="25" rx="10" fill="#ffc85a" />
      <rect x="31" y="44" width="118" height="25" rx="10" fill="#ff8652" />
      <rect x="41" y="30" width="98" height="52" rx="17" fill="#fff9e5" />
      <rect x="53" y="39" width="74" height="33" rx="12" fill="#232442" />
      <g stroke="#8efce8" strokeWidth="6" className={styles.eyes}>
        <path d="M73 52v7m34-7v7" />
      </g>
      <path d="M85 60q5 6 10 0" stroke="#8efce8" strokeWidth="2" />
      <path d="M40 100q4-24 20-14l12 12v5H43zm100 0q-4-24-20-14l-12 12v5h29Z" fill="#fff9e5" />
      <path d="M86 90h8" />
    </>
  );
}

function Server() {
  return (
    <>
      <path d="M75 69C44 73 43 43 60 40Q59 21 80 23c11-19 41-12 41 11 23 0 25 32 6 35Z" fill="#fffcf5" />
      <path d="M94 48V29m-9 9 9-9 9 9" stroke="#304cea" strokeWidth="4" />
      {[53, 78].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="31" y="0" width="119" height="25" rx="6" fill="#bbcaff" />
          <rect x="31" y="0" width="99" height="25" rx="6" fill="#425bff" />
          <circle cx="46" cy="12" r="5" fill="#92fcc4" />
          <circle cx="61" cy="12" r="5" fill="#ffcf59" />
          <path d="M90 9v7m7-7v7m7-7v7m7-7v7" stroke="#fff9e5" strokeWidth="2" />
          <path d="M138 8v9m5-9v9" strokeWidth="2" />
        </g>
      ))}
    </>
  );
}

const objects = [Books, Disk, Robot, Server];

export default function SkillsDesk() {
  const [selected, setSelected] = useState(0);
  const current = SKILL_CATEGORIES[selected];

  return (
    <section id="skills" className="section section-bordered">
      <div className="section-heading">
        <div>
          <span className="eyebrow">04 / Skills</span>
          <h2>My everyday toolkit<span>.</span></h2>
        </div>
      </div>
      <div className={styles.desk}>
        <div className={styles.objects} role="group" aria-label="Explore skills by category">
          {SKILL_CATEGORIES.map(({ title }, index) => {
            const Illustration = objects[index];
            return (
              <button
                key={title}
                type="button"
                aria-pressed={selected === index}
                aria-controls="skill-inventory"
                onClick={() => setSelected(index)}
              >
                <svg viewBox="0 0 180 120" aria-hidden="true" fill="none" stroke="#191925" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
                  <ellipse cx="90" cy="104" rx="74" ry="7" fill="currentColor" opacity=".14" stroke="none" />
                  <g className={styles.prop}><Illustration /></g>
                </svg>
                <span>{title}</span>
              </button>
            );
          })}
        </div>
        <div id="skill-inventory" aria-live="polite" aria-atomic="true" className={styles.inventory}>
          <ul key={current.title} aria-label={current.title}>
            {current.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
