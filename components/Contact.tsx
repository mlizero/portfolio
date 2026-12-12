"use client";
import { useState } from "react";
import { Copy, Check, Github, Linkedin } from "lucide-react";
import { Section } from "./Section";
import { profile } from "@/data/profile";
function CopyBtn({ value, label }: { value: string; label: string }) {
  const [ok, setOk] = useState(false);
  return (<button onClick={() => { navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1800); }}
    className="flex w-full items-center justify-between rounded-sm border border-white/10 bg-panel px-4 py-3 text-left hover:border-accent">
    <span><span className="block text-xs text-zinc-500">{label}</span><span className="text-white">{value}</span></span>{ok ? <Check size={16} className="text-accent" /> : <Copy size={16} />}</button>);
}
export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erreur d'envoi.");
      setStatus("sent"); form.reset();
    } catch (x) { setErr(x instanceof Error ? x.message : "Erreur d'envoi."); setStatus("error"); }
  }
  return (
    <footer id="contact" className="border-t border-white/5">
      <Section id="contact-form" title="Travaillons ensemble">
        <div className="grid gap-8 md:grid-cols-2">
          <form onSubmit={submit} className="space-y-3">
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <input name="name" required maxLength={100} placeholder="Nom" className="w-full rounded-sm border border-white/10 bg-panel px-4 py-3 outline-none focus:border-accent" />
            <input name="email" type="email" required placeholder="Email" className="w-full rounded-sm border border-white/10 bg-panel px-4 py-3 outline-none focus:border-accent" />
            <textarea name="message" required rows={4} maxLength={4000} placeholder="Votre message" className="w-full rounded-sm border border-white/10 bg-panel px-4 py-3 outline-none focus:border-accent" />
            <button disabled={status === "sending"} className="rounded-sm bg-accent px-6 py-3 font-medium text-ink accent-t disabled:opacity-60">{status === "sending" ? "Envoi en cours…" : "Envoyer le message"}</button>
            <p role="status" className={`text-sm ${status === "error" ? "text-red-400" : "text-accent"}`}>{status === "sent" && "Message envoyé, merci ! Je te réponds rapidement."}{status === "error" && err}</p>
          </form>
          <div className="space-y-3">
            <CopyBtn value={profile.email} label="Email" /><CopyBtn value={profile.phone} label="Téléphone" />
            <div className="flex gap-3 pt-2"><a href={profile.github} className="flex items-center gap-2 hover:text-accent"><Github size={18} />GitHub</a><a href={profile.linkedin} className="flex items-center gap-2 hover:text-accent"><Linkedin size={18} />LinkedIn</a></div>
          </div>
        </div>
        <p className="mt-16 text-xs text-zinc-600">© 2026 Mattéo Lizero · Coudoux (13), PACA</p>
      </Section>
    </footer>
  );
}
