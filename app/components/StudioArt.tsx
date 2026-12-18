"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";

// A small, local version of the React Bits Magnet interaction.
export default function StudioArt() {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 170, damping: 16 });
  const y = useSpring(0, { stiffness: 170, damping: 16 });

  return (
    <div
      aria-hidden="true"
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
      <motion.div className="studio-art" style={{ x, y }} />
    </div>
  );
}
