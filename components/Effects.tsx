"use client";
import { motion, useScroll, useSpring } from "framer-motion";
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div style={{ scaleX: s }} className="fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-accent" />;
}
