"use client";
import { motion } from "framer-motion";
const ends = [[40,110],[60,255],[70,400],[210,30],[470,60],[570,140],[560,380],[320,470]];
const traces = ["M260 225 H140 V110 H40", "M260 255 H60", "M260 290 H160 V400 H70", "M290 200 V90 H210 V30", "M350 200 V60 H470", "M380 230 H500 V140 H570", "M380 290 H460 V380 H560", "M320 320 V470"];
export function Board() {
  return (
    <svg viewBox="0 0 600 500" aria-hidden className="h-auto w-full overflow-visible">
      {traces.map((d, k) => (<g key={d}>
          <motion.path d={d} fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinejoin="round" {...({ initial: { pathLength: 0, opacity: 0.2 }, animate: { pathLength: 1, opacity: 0.8 } } as object)} transition={{ delay: 0.6 + k * 0.15, duration: 1.4, ease: "easeInOut" }} />        <circle r="3.5" fill="rgb(var(--accent))" opacity="0">
          <animateMotion dur={`${3 + k * 0.6}s`} repeatCount="indefinite" path={d} begin={`${2 + k * 0.3}s`} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur={`${3 + k * 0.6}s`} repeatCount="indefinite" begin={`${2 + k * 0.3}s`} />
        </circle>
        <motion.circle cx={ends[k][0]} cy={ends[k][1]} r="6" fill="rgb(var(--bg))" stroke="rgb(var(--accent))" strokeWidth="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 + k * 0.15 }} />
      </g>))}
      <rect x="260" y="200" width="120" height="120" rx="4" fill="rgb(var(--panel))" stroke="rgb(var(--accent))" strokeOpacity=".6" strokeWidth="2" className="accent-t" />
      <text x="320" y="268" textAnchor="middle" className="fill-white font-display" fontSize="44" fontWeight="600">ML</text>
      <text x="320" y="296" textAnchor="middle" className="fill-zinc-500 font-mono" fontSize="11">MLZ-25</text>
    </svg>
  );
}
