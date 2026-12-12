"use client";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { skills } from "@/data/profile";
import { useMode } from "./ModeProvider";
const layer = { iot: "Couche hardware", dev: "Couche software", all: "Transverse" } as const;
export function Skills() {
  const { mode } = useMode();
  return (
    <Section id="competences" title="Compétences">
      {skills.map((s) => {
        const on = mode === "all" || s.kind === mode || s.kind === "all";
        return (
          <motion.div key={s.title} animate={{ opacity: on ? 1 : 0.25 }} transition={{ duration: 0.5 }} className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-[260px_1fr]">
            <div><h3 className="font-display text-xl font-medium text-white">{s.title}</h3><p className="mt-1 font-mono text-xs text-accent accent-t">{layer[s.kind]}</p></div>
            <p className="flex flex-wrap gap-x-5 gap-y-2 font-display text-2xl leading-snug text-zinc-500 sm:text-3xl">
              {s.items.map((it, k) => (
                <motion.span key={it} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ delay: k * 0.03 }}
                  className="cursor-default transition-colors duration-200 hover:text-accent">{it}</motion.span>))}
            </p>
          </motion.div>
        );
      })}
    </Section>
  );
}
