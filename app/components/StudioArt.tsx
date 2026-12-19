"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { PixelCat, Rover } from "./Characters";

const screens = ["Smile", "Cat", "Robot"];

// A small, local version of the React Bits Magnet interaction.
export default function StudioArt() {
  const [screen, setScreen] = useState(0);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 170, damping: 16 });
  const y = useSpring(0, { stiffness: 170, damping: 16 });

  return (
    <button
      type="button"
      aria-label={`Switch screen. Showing ${screens[screen]}`}
      onClick={() => setScreen((screen + 1) % screens.length)}
      className="studio"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.08);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.08);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.svg aria-hidden="true" className="studio-art" viewBox="0 0 500 460" style={{ x, y }}>
        <g transform="rotate(-5 250 220)">
          <g key={screen} className="screen-swap">
            {screen === 0 ? (
              <g stroke="#fffbee" strokeLinecap="round" fill="none">
                <path className="eyes" d="M194 168v21m49-21v21" strokeWidth="12" />
                <path d="M187 210q32 36 64 0" strokeWidth="7" />
              </g>
            ) : (
              <g transform="translate(159 132) scale(1.2)">
                {screen === 1 ? <PixelCat /> : <Rover />}
              </g>
            )}
          </g>
        </g>
      </motion.svg>
      <span className="switch-screen">
        <RefreshCw size={13} /> Switch screen
      </span>
    </button>
  );
}
