import { Project } from "@/data/projects";
export function Visual({ p, className = "" }: { p: Project; className?: string }) {
  const iot = p.category === "iot";
  const initials = p.title.split(" ").map((w) => w[0]).join("").slice(0, 3);
  return (
    <div className={`relative overflow-hidden ${iot ? "bg-[#0f2a1e]" : "bg-[#0d1a33]"} ${className}`}>
      {p.images[0] ? <img src={p.images[0].src} alt={p.images[0].alt} className="h-full w-full object-cover" /> : (<>
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgb(255_255_255/.4)_1px,transparent_1px)] [background-size:18px_18px]" />
        <span className="absolute -bottom-6 -right-2 font-display text-[9rem] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--accent)/.55)]">{initials}</span>
        <span className="absolute left-4 top-4 font-mono text-[11px] text-white/50">{iot ? "Hardware" : "Software"}, visuel à ajouter</span>
      </>)}
    </div>
  );
}
