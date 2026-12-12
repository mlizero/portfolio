"use client";
import { Mail } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
const links = [["Parcours", "#parcours"], ["Compétences", "#competences"], ["Projets", "#projets"]];
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="font-mono text-lg font-bold text-white">ML<span className="text-accent accent-t">.</span></a>
        <div className="hidden gap-6 text-sm md:flex">{links.map(([l, h]) => <a key={h} href={h} className="text-zinc-400 hover:text-white">{l}</a>)}</div>
        <ModeToggle id="nav" />
        <a href="#contact" className="hidden items-center gap-2 rounded-sm bg-accent px-4 py-2 text-sm font-medium text-ink accent-t sm:flex"><Mail size={14} />Contact</a>
      </nav>
    </header>
  );
}
