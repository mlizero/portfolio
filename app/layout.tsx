import "./globals.css";
import { Bricolage_Grotesque, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { ModeProvider } from "@/components/ModeProvider";
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });
export const metadata = { title: "Mattéo Lizero — Architecte logiciel & IoT", description: "Portfolio de Mattéo Lizero : développeur full-stack et architecte IoT." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="fr" className={`${display.variable} ${body.variable} ${mono.variable}`}><body><ModeProvider>{children}</ModeProvider></body></html>);
}
