"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { PixelCat, Rover } from "./Characters";
import styles from "./StudioArt.module.css";

const screens = ["Smile", "Cat", "Robot"];
const rows = [
  ["Esc", ..."1234567890", "←"],
  ["Tab", ..."QWERTYUIOP", "↵"],
  ["⇧", ..."ASDFGHJKL", "↑", "⇧"],
  ["⌘", ..."ZXCVBNM", " ", "←", "↓", "→"],
];

function Keyboard() {
  const keyboard = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const keys = Array.from(keyboard.current!.querySelectorAll<SVGGElement>("[data-note]"));
    function type(event: KeyboardEvent) {
      if (event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, [contenteditable]")) return;
      const key = keys.find(k => k.dataset.note === event.key.toUpperCase());
      key?.classList.add(styles.pressed);
    }
    window.addEventListener("keydown", type);
    return () => window.removeEventListener("keydown", type);
  }, [reduced]);

  return (
    <g ref={keyboard} strokeWidth="2">
      <path d="M41 479v15l360 57 93-67v-14" fill="#817ea1" strokeWidth="4"/>
      <path d="M41 479v15l360 57v-15" fill="#cac5cf" strokeWidth="3"/>
      <g transform="matrix(1 .158 -.97 .7 134 412)">
        <rect width="360" height="96" fill="#fdf6de" strokeWidth="4" rx="5" />
        <rect x="8" y="8" width="344" height="80" fill="#514d68" rx="5"/>
        {rows.map((row, i) => row.map((key, j) => {
          const space = key === " ";
          const unit = i === 3 ? 342 / 15 : 342 / 12;
          const w = (space ? 4 : 1) * unit - 2;
          const x = 10 + (i === 3 && j > 8 ? j + 3 : j) * unit;
          const color = key === "Esc" || key === "↵" ? "#ff8157"
            : space || key === "Tab" || key === "⇧" ? "#8299ff" : "#fff9ec";
          const code = ({ Esc: "ESCAPE", "↵": "ENTER", "↑": "ARROWUP", "←": "ARROWLEFT",
            "↓": "ARROWDOWN", "→": "ARROWRIGHT", "⇧": "SHIFT" } as Record<string, string>)[key];
          return (
            <g key={j} transform={`translate(${x} ${9 + i * 20})`}>
              <g className={styles.key} data-note={code ?? key.toUpperCase()}
                onPointerDown={event => {
                  if (!reduced) event.currentTarget.classList.add(styles.pressed);
                }}
                onAnimationEnd={event => event.currentTarget.classList.remove(styles.pressed)}>
                <rect width={w} height="18" rx="3" fill="#a7a2b8" />
                <rect x="-4" y="-6" width={w} height="18" rx="3" fill={color} />
                <text x={w / 2 - 4} y="7" fill="#201f34" stroke="none" fontSize="9" fontWeight="700" textAnchor="middle">{key}</text>
              </g>
            </g>
          );
        }))}
      </g>
    </g>
  );
}

export default function StudioArt() {
  const [screen, setScreen] = useState(0);
  const reduced = useReducedMotion();
  const x = useSpring(0);
  const y = useSpring(0);

  return (
    <div className={styles.scene}
      onPointerMove={event => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - rect.left) / rect.width - 0.5) * 26);
        y.set(((event.clientY - rect.top) / rect.height - 0.5) * 18);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <button type="button" className={styles.switcher}
        title="Switch screen"
        aria-label={`Switch screen. Showing ${screens[screen]}`}
        onClick={() => setScreen((screen + 1) % screens.length)} />
      <svg aria-hidden="true" viewBox="0 0 640 570" fill="#fff9ea"
        stroke="#201f34" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <radialGradient id="crt-light">
            <stop stopColor="#506bff" />
            <stop offset=".8" stopColor="#304bea" />
            <stop offset="1" stopColor="#2036ad" />
          </radialGradient>
          <pattern width="5" height="5" patternUnits="userSpaceOnUse" id="crt-scan">
            <path d="M0 0h5" stroke="#081066" strokeWidth="1.5" opacity=".46"/>
          </pattern>
          <path id="glint" d="M0-26Q3-2 21 0Q3 2 0 26Q-3 2-21 0Q-3-2 0-26Z" />
        </defs>

        <path fill="#7772cf" opacity=".19" stroke="none" d="M15 399 223 299 636 372 596 474 410 567 55 511 24 477 112 416Z" />
        <path d="M545 376C650 329 631 428 574 431Q527 435 550 465" fill="none" strokeWidth="6" />
        <path d="M170 391v26l267 42 115-53v-32" fill="#48465f" />
        <path d="M170 391v26l267 42v-22" fill="#a19eb5"/>

        {/* Top and side planes of the CRT case. */}
        <path d="M143 89 251 36Q261 31 278 34L565 79Q587 82 587 106V358Q587 379 570 386L450 443Z" fill="#b3aec3" />
        <path d="M143 89 251 36Q261 31 278 34L565 79Q578 81 582 90L450 150Z" />
        <path d="M464 414 570 365Q578 361 578 349V96L464 149Z" stroke="none" fill="#c9c4cf" />
        <g transform="matrix(1 .155 .88 -.42 230 80)" strokeWidth="5">
          {Array.from({length: 20}, (_, i) => <path key={i} d={`M${i*10} 0v68`} />)}
        </g>
        <g transform="matrix(1 -.47 0 1 480 171)">
          {Array.from({length: 9}, (_, i) => <path key={i} strokeWidth="6" d={`M${i*10} 0v55`} />)}
          <rect y="176" width="78" height="38" rx="3" fill="#a6a0b3" strokeWidth="2"/>
          <path d="M9 186h60m-60 8h60m-60 8h60" strokeWidth="3"/>
        </g>
        <g transform="matrix(1 .155 0 1 128 86)">
          <rect width="336" height="310" rx="25" fill="#d6d1d6"/>
          <rect width="329" height="301" rx="24" stroke="none" />
          <rect width="336" height="310" rx="25" fill="none"/>
          <rect x="20" y="20" width="296" height="221" rx="27" fill="#9d97a8" strokeWidth="3"/>
          <rect x="28" y="29" width="281" height="206" rx="26" fill="#18182f" />
          <path id="crt-face" d="M42 68Q43 45 67 43Q168 34 270 43Q293 45 295 68Q301 132 295 194Q293 218 270 220Q170 229 67 220Q43 218 42 194Q36 132 42 68Z" fill="url(#crt-light)" stroke="none" />
          <use href="#crt-face" fill="url(#crt-scan)" />
          <path d="M54 84Q53 55 81 55L105 54M273 200l7-9" fill="none" stroke="#96baff" strokeWidth="6"/>
          <motion.g style={{ x, y }}>
            <g key={screen} className={styles.boot}>
              {screen === 0 ? (
                <g stroke="#e6ffff" fill="none" className={styles.face}>
                  <path className={styles.blink} d="M128 98v30m81-30v30" strokeWidth="18" />
                  <path d="M132 158q36 42 73 0" strokeWidth="10" />
                  <path d="M102 150l5-9m6 10 5-9m101 8 5-9m6 10 5-9" stroke="#ffb9d2" strokeWidth="5"/>
                </g>
              ) : (
                <g transform="translate(92 61) scale(1.54)">
                  {screen === 1 ? <PixelCat /> : <Rover />}
                </g>
              )}
            </g>
          </motion.g>
          <rect x="25" y="257" width="37" height="31" rx="6" fill="#3653ff" strokeWidth="2"/>
          <path d="M39 267l-5 5 5 5m9-10 5 5-5 5" fill="none" stroke="white" strokeWidth="3" />
          <circle cx="80" cy="273" r="6" fill="#74f5ad" strokeWidth="3"/>
          <path d="M184 266h120" strokeWidth="10"/>
          <path d="M188 266h113" stroke="#5f5c79" strokeWidth="3"/>
          <rect x="280" y="280" width="26" height="7" rx="3" strokeWidth="2" fill="#ff855c"/>
        </g>

        {/* Orange code sticker. */}
        <g transform="translate(483 239) rotate(-16)">
          <rect x="4" y="5" width="121" height="79" rx="17" fill="#201f34"/>
          <rect width="121" height="79" rx="17" fill="#ff855c" />
          <path d="M37 26 21 40l16 14m47-28 16 14-16 14M68 17 53 62" fill="none" strokeWidth="7" />
        </g>

        {/* Succulent in a striped ceramic pot. */}
        <g transform="translate(76 333)">
          <path d="M-5 0Q-51-59-14-107Q22-86 7 0Z" fill="#52c094" />
          <path d="M1 0Q-13-62-65-59Q-60-12 1 0Z" fill="#9ede8a"/>
          <path d="M0 0Q-3-64 47-72Q55-23 0 0Z" fill="#b6e892"/>
          <path d="M-42-42-3-5M31-51 5-6" fill="none" strokeWidth="3"/>
          <path d="M-47-7-37 48Q0 72 37 48L47-7" fill="#ffbe46" />
          <path d="M-40 29Q0 48 40 29" stroke="#fff7dc" strokeWidth="8" fill="none"/>
          <path d="M-48-17Q0-1 48-17V0Q0 20-48 0Z" fill="#ffdc6b"/>
        </g>
        <Keyboard />
        <g transform="translate(498 481) rotate(-15)">
          <path d="M-15 21Q1-22 43-20Q85-19 88 15Q88 42 24 44Q-22 44-15 21Z" fill="#b2abc2"/>
          <path d="M-15 21Q-1-29 44-26Q85-24 88 10Q62 37-15 21Z"/>
          <path d="M48-25 27 2M1-5Q47-10 66 21" fill="none" strokeWidth="3"/>
          <path d="M40-15 31-5" strokeWidth="7"/>
        </g>
        <use href="#glint" x="68" y="116" fill="#ffda5e"/>
        <use href="#glint" transform="translate(104 58) scale(.6)" fill="#748aff"/>
        <use href="#glint" transform="translate(592 42) scale(.82)" fill="#ffda5e"/>
      </svg>
    </div>
  );
}
