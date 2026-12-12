"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Lock, ArrowRight, ArrowLeft } from "lucide-react";
import { Project } from "@/data/projects";
import { Visual } from "./Visual";
const tabs = ["Aperçu & Détails", "Galerie", "Liens & Autres"];
export function ProjectModal({ project: p, list, onClose, onNav }: { project: Project | null; list: Project[]; onClose: () => void; onNav: (p: Project) => void }) {
  const [tab, setTab] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { setTab(0); setZoom(null); box.current?.scrollTo({ top: 0 }); }, [p?.id]);
  useEffect(() => { document.body.style.overflow = p ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [p]);
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === "Escape" && (zoom !== null ? setZoom(null) : onClose()); window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f); }, [zoom, onClose]);
  const i = p ? list.findIndex((x) => x.id === p.id) : 0;
  const next = list[(i + 1) % list.length], prev = list[(i - 1 + list.length) % list.length];
  return (
    <AnimatePresence>
      {p && (
        <motion.div key="modal" ref={box} role="dialog" aria-modal="true" aria-label={p.title} className="fixed inset-0 z-50 overflow-y-auto bg-ink"
          initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ clipPath: "inset(100% 0 0 0)" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
            <span className="font-mono text-xs text-zinc-500">Projets / {p.title}</span>
            <div className="flex items-center gap-2">
              <button onClick={() => onNav(prev)} aria-label="Projet précédent" className="p-2 hover:text-accent"><ArrowLeft size={18} /></button>
              <button onClick={() => onNav(next)} aria-label="Projet suivant" className="p-2 hover:text-accent"><ArrowRight size={18} /></button>
              <button onClick={onClose} aria-label="Fermer" className="ml-2 flex items-center gap-2 border border-white/20 px-3 py-1.5 text-sm hover:border-accent hover:text-accent"><X size={16} />Fermer</button>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-4 pb-24 pt-12">
            <p className="font-mono text-sm text-accent accent-t">{p.category === "iot" ? "IoT & Embarqué" : "Développement logiciel"}, {p.kind}</p>
            <motion.h2 key={p.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }} className="mt-3 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-8xl">{p.title}</motion.h2>
            <p className="mt-4 text-xl text-zinc-400">{p.subtitle}</p>
            <Visual p={p} className="mt-10 h-[38vh] w-full" />
            <div role="tablist" className="mt-10 flex gap-8 border-b border-white/10">{tabs.map((t, k) => (
              <button key={t} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`relative pb-3 font-display text-lg ${tab === k ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}>
                {t}{tab === k && <motion.span layoutId="tabline" className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" />}</button>))}</div>
            <div className="mt-10 grid gap-12 md:grid-cols-[260px_1fr]">
              <dl className="space-y-6 text-sm md:sticky md:top-20 md:self-start">
                <div><dt className="font-mono text-xs text-zinc-500">Rôle</dt><dd className="mt-1 text-white">{p.role}</dd></div>
                <div><dt className="font-mono text-xs text-zinc-500">Contexte</dt><dd className="mt-1 text-white">{p.context}</dd></div>
                <div><dt className="font-mono text-xs text-zinc-500">Stack</dt><dd className="mt-1 leading-relaxed text-white">{p.stack.join(", ")}</dd></div>
              </dl>
              <motion.div key={p.id + tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                {tab === 0 && (<>
                  <p className="font-display text-2xl leading-snug text-white sm:text-3xl">{p.summary}</p>
                  <ul className="mt-8">{p.features.map((f) => <li key={f} className="flex gap-4 border-t border-white/10 py-4"><span className="mt-2.5 h-px w-5 shrink-0 bg-accent accent-t" />{f}</li>)}</ul>
                </>)}
                {tab === 1 && (p.images.length === 0
                  ? <div className="columns-2 gap-3">{["aspect-video", "aspect-square", "aspect-[3/4]", "aspect-video"].map((a, n) => <div key={n} className={`${a} mb-3 flex items-center justify-center border border-dashed border-white/15 font-mono text-xs text-zinc-600`}>Visuel {n + 1} à ajouter</div>)}</div>
                  : <div className="columns-2 gap-3">{p.images.map((im, n) => (
                      <button key={im.src} onClick={() => setZoom(n)} className="mb-3 block w-full cursor-zoom-in overflow-hidden text-left"><img src={im.src} alt={im.alt} className="w-full transition duration-500 hover:scale-105" />{im.caption && <p className="py-2 font-mono text-xs text-zinc-500">{im.caption}</p>}</button>))}</div>)}
                {tab === 2 && (p.resources.length === 0 ? <p className="text-zinc-500">Aucune ressource complémentaire pour ce projet.</p> :
                  <ul>{p.resources.map((r) => (
                    <li key={r.label} className="flex items-center justify-between gap-3 border-t border-white/10 py-5">
                      <span className="font-display text-xl text-white">{r.label}</span>
                      {r.isPrivate ? <span className="inline-flex items-center gap-1.5 border border-amber-400/30 px-3 py-1 text-xs text-amber-300"><Lock size={12} />Privé, disponible sur demande</span>
                        : <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-accent px-4 py-2 text-sm font-medium text-ink">Ouvrir <ExternalLink size={14} /></a>}
                    </li>))}</ul>)}
              </motion.div>
            </div>
            <button onClick={() => onNav(next)} className="group mt-24 block w-full border-t border-white/10 pt-8 text-left">
              <span className="font-mono text-xs text-zinc-500">Projet suivant</span>
              <span className="mt-2 flex items-center justify-between font-display text-4xl font-medium text-white transition group-hover:text-accent sm:text-6xl">{next.title}<ArrowRight className="transition group-hover:translate-x-3" size={40} /></span>
            </button>
          </div>
          {zoom !== null && p.images[zoom] && (<div className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-black/90 p-4" onClick={() => setZoom(null)}><img src={p.images[zoom].src} alt={p.images[zoom].alt} className="max-h-full max-w-full" /></div>)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
