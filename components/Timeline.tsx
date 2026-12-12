"use client";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { timeline } from "@/data/profile";
export function Timeline() {
  return (
    <Section id="parcours" title="Parcours">
      {timeline.map((t) => (
        <motion.div key={t.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-60px" }} transition={{ duration: 0.7 }} className="grid gap-3 border-t border-white/10 py-8 md:grid-cols-[240px_1fr]">
          <p className="font-mono text-sm text-accent accent-t">{t.period}</p>
          <div>
            <h3 className="font-display text-2xl font-medium text-white">{t.title}</h3>
            <p className="text-zinc-500">{t.place}</p>
            {t.points.length > 0 && <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-zinc-400">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </div>
        </motion.div>
      ))}
    </Section>
  );
}
