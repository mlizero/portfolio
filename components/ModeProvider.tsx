"use client";
import { createContext, useContext, useEffect, useState } from "react";
export type Mode = "all" | "dev" | "iot";
const Ctx = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: "all", setMode: () => {} });
export const useMode = () => useContext(Ctx);
export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("all");
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);
  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}
