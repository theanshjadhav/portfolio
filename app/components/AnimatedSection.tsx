"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.7,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  const { x, y } = directionMap[direction];

  return (
    <div
      ref={ref}
      className={className}
      style={{
        animation: isInView
          ? `reveal ${duration}s cubic-bezier(.16,1,.3,1) ${delay}s backwards`
          : undefined,
        "--reveal-x": `${x}px`,
        "--reveal-y": `${y}px`,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
