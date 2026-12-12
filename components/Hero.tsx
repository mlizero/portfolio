"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
import { Magnetic } from "./Magnetic";
import { Board } from "./Board";
import { NetworkCanvas } from "./NetworkCanvas";
import { useMode } from "./ModeProvider";
function useScramble(text: string, trigger: number) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!trigger) return;
    const chars = "01<>/{}#*+"; let n = 0;
    const t = setInterval(() => { n += 0.4; setOut(text.split("").map((ch, i) => (i < n ? ch : chars[Math.floor(Math.random() * chars.length)])).join("")); if (n >= text.length) clearInterval(t); }, 40);
    return () => clearInterval(t);
  }, [text, trigger]);
  return out;
}
const words = { all: ["des systèmes connectés", "des applications full-stack"], dev: ["des applications .NET et React", "des interfaces 3D"], iot: ["des objets connectés", "des réseaux LoRa"] };
const ease = [0.76, 0, 0.24, 1] as const;
export function Hero() {
  const { mode } = useMode();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [hov, setHov] = useState(0);
  const trig = inView ? 1 + hov : 0;
  const l1 = useScramble("Mattéo", trig), l2 = useScramble("Lizero", trig);
  useEffect(() => { const t = setInterval(() => setI((n) => n + 1), 2800); return () => clearInterval(t); }, []);
  const list = words[mode];
  return (
    <section id="top" ref={ref} className="relative overflow-hidden px-4 pb-24 pt-16 sm:pt-24">
      <NetworkCanvas />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 border border-white/15 px-3 py-1 font-mono text-xs">
            <span className="h-2 w-2 animate-pulse bg-accent accent-t" />Disponible, PACA / Mobile
          </motion.span>
          <h1 onMouseEnter={() => setHov((h) => h + 1)} aria-label="Mattéo Lizero" className="mt-8 font-display text-[clamp(4.2rem,13vw,10rem)] font-semibold leading-[0.82] tracking-tighter text-white cursor-default">
            {[l1, l2].map((l, k) => <span key={k} aria-hidden className="block pb-[0.08em]">{l}</span>)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-8 min-h-[4rem] font-display text-2xl text-zinc-300 sm:text-3xl">
            Je conçois <motion.span key={mode + i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-block text-accent accent-t">{list[i % list.length]}.</motion.span>
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="space-y-6">
            <p className="max-w-md text-zinc-400">Architecte logiciel spécialisé IoT (Bac+5) et développeur full-stack. Du capteur ESP32 à l'interface web : bascule d'une casquette à l'autre, le site change avec elle.</p>
            <ModeToggle id="hero" />
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic><a href="#projets" className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 font-medium text-ink accent-t">Voir mes projets <ArrowDown size={16} /></a></Magnetic>
              <Magnetic><a href="/cv/cv-dev.pdf" download className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3 hover:border-accent"><Download size={16} />CV Dev logiciel</a></Magnetic>
              <Magnetic><a href="/cv/cv-iot.pdf" download className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3 hover:border-accent"><Download size={16} />CV IoT</a></Magnetic>
            </div>
          </motion.div>
        </div>
        <div key={String(inView)} className="hidden md:block"><Board /></div>
      </div>
    </section>
  );
}
