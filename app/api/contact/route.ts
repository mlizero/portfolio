import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { name, email, message, website } = await req.json().catch(() => ({}));
  if (website) return NextResponse.json({ ok: true }); // champ piège : un robot l'a rempli, on ignore en silence
  if (typeof name !== "string" || typeof message !== "string" || typeof email !== "string" || !name.trim() || !message.trim() || !/^\S+@\S+\.\S+$/.test(email) || name.length > 100 || message.length > 4000)
    return NextResponse.json({ error: "Vérifie les champs du formulaire." }, { status: 400 });
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ error: "Envoi non configuré côté serveur." }, { status: 500 });
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email, subject: `Portfolio : message de ${name.trim()}`, text: `De : ${name.trim()} <${email}>\n\n${message.trim()}` }),
  });
  if (!r.ok) return NextResponse.json({ error: "L'envoi a échoué, réessaie ou écris-moi directement par email." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
