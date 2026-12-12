"use client";
import { motion } from "framer-motion";
import { useMode, Mode } from "./ModeProvider";
const items: { id: Mode; label: string }[] = [{ id: "all", label: "Global" }, { id: "dev", label: "Dev logiciel" }, { id: "iot", label: "IoT / Embarqué" }];
export function ModeToggle({ id = "t" }: { id?: string }) {
  const { mode, setMode } = useMode();
  return (
    <div role="tablist" aria-label="Mode du portfolio" className="relative inline-flex rounded-sm border border-white/10 bg-white/5 p-1 text-sm">
      {items.map((i) => (
        <button key={i.id} role="tab" aria-selected={mode === i.id} onClick={() => setMode(i.id)}
          className={`relative z-10 rounded-sm px-3 py-1.5 transition-colors sm:px-4 ${mode === i.id ? "text-ink font-medium" : "text-zinc-400 hover:text-white"}`}>
          {mode === i.id && <motion.span layoutId={`pill-${id}`} className="absolute inset-0 -z-10 rounded-sm bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          {i.label}
        </button>
      ))}
    </div>
  );
}
