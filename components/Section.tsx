"use client";
import { motion } from "framer-motion";
export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-28">
      <div className="mb-14 overflow-hidden pb-2">
        <motion.h2 initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: false, amount: 0.8 }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} className="font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl">{title}</motion.h2>
      </div>
      {children}
    </section>
  );
}
