"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-60 h-1 w-full origin-left bg-transparent"
    >
      <motion.div
        className="h-full bg-linear-to-r from-accent via-sky-300 to-amber-200"
        style={{ scaleX }}
      />
    </motion.div>
  );
}