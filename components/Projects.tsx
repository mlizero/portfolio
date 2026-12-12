"use client";
import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";
import { Visual } from "./Visual";
import { ProjectModal } from "./ProjectModal";
import { projects, Project } from "@/data/projects";
import { useMode } from "./ModeProvider";
export function Projects() {
  const { mode } = useMode();
  const [kind, setKind] = useState<"Tous" | "Perso" | "Académique">("Tous");
  const [open, setOpen] = useState<Project | null>(null);
  const [hover, setHover] = useState<Project | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });
  const list = projects.filter((p) => kind === "Tous" || p.kind === kind).sort((a, b) => Number(b.category === mode) - Number(a.category === mode));
  return (
    <Section id="projets" title="Projets">
      <div className="mb-6 flex items-center justify-between font-mono text-sm">
        <div className="flex gap-5">{(["Tous", "Perso", "Académique"] as const).map((k) => (
          <button key={k} onClick={() => setKind(k)} className={`border-b pb-1 accent-t ${kind === k ? "border-accent text-accent" : "border-transparent text-zinc-500 hover:text-white"}`}>{k}</button>))}</div>
        <span className="text-zinc-600">{list.length} projets</span>
      </div>
      <div onMouseMove={(e) => { x.set(e.clientX); y.set(e.clientY); }} onMouseLeave={() => setHover(null)}>
        {list.map((p) => {
          const on = mode === "all" || p.category === mode;
          return (
            <motion.button layout key={p.id} onClick={() => setOpen(p)} onMouseEnter={() => setHover(p)} animate={{ opacity: on ? 1 : 0.28 }}
              className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 border-t border-white/10 py-7 text-left md:grid-cols-[1.5fr_1fr_auto_auto]">
              <span className="font-display text-3xl font-medium text-white transition-all duration-300 group-hover:translate-x-3 group-hover:text-accent sm:text-5xl">{p.title}</span>
              <span className="hidden font-mono text-xs text-zinc-500 md:block">{p.stack.slice(0, 3).join(", ")}</span>
              <span className="hidden text-sm text-zinc-500 sm:block">{p.category === "iot" ? "IoT" : "Dev"}, {p.kind}</span>
              <ArrowUpRight className="transition duration-300 group-hover:rotate-45 group-hover:text-accent" />
            </motion.button>
          );
        })}
        <div className="border-t border-white/10" />
      </div>
      <AnimatePresence>{hover && !open && (
        <motion.div key="pv" style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block">
          <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 3 }} exit={{ opacity: 0, scale: 0.8 }} className="-mt-24 ml-10 w-72 border border-white/20 shadow-2xl">
            <Visual p={hover} className="h-44 w-72" />
          </motion.div>
        </motion.div>)}</AnimatePresence>
      <ProjectModal project={open} list={list} onClose={() => setOpen(null)} onNav={setOpen} />
    </Section>
  );
}
