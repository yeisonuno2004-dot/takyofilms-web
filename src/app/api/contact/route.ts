/**
 * POST /api/contact — recibe el formulario de /contacto.
 *
 * - Con `RESEND_API_KEY`: envía el mensaje por correo con Resend.
 * - Sin clave en desarrollo: valida y responde con un envío simulado.
 * - Sin clave en producción: responde 503 para no perder mensajes en silencio.
 *
 * Variables (ver `.env.local.example`): RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 */
import { serviceOptions, validateContact, type ContactPayload, type ContactResponse } from "@/lib/contact";
import { getServices, getSiteSettings } from "@/lib/content";

const json = (body: ContactResponse, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Solicitud inválida." }, 400);
  }

  // Trampa anti-spam: los bots rellenan el campo oculto «website».
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json({ ok: true, message: "¡Gracias! Te responderemos pronto." });
  }

  const result = validateContact(body, serviceOptions(await getServices()));
  if (!result.ok) {
    return json({ ok: false, error: "Revisa los campos marcados.", errors: result.errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contacto] Envío simulado (falta RESEND_API_KEY):", result.data);
      return json({
        ok: true,
        simulated: true,
        message: "Envío simulado: el formulario funciona, pero falta RESEND_API_KEY para enviar el correo de verdad.",
      });
    }
    console.error("[contacto] RESEND_API_KEY no está configurada; el mensaje no se envió.");
    const { contactEmail } = await getSiteSettings();
    return json(
      { ok: false, error: `El formulario aún no está activo. Escríbenos a ${contactEmail}.` },
      503,
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildEmail(result.data, (await getSiteSettings()).contactEmail)),
    });
    if (!res.ok) {
      console.error("[contacto] Resend respondió", res.status, await res.text());
      return json({ ok: false, error: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos." }, 502);
    }
  } catch (err) {
    console.error("[contacto] Error de red con Resend:", err);
    return json({ ok: false, error: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos." }, 502);
  }

  return json({ ok: true, message: "¡Gracias! Recibimos tu mensaje y te responderemos pronto." });
}

function buildEmail(d: ContactPayload, contactEmail: string) {
  const to = process.env.CONTACT_TO_EMAIL || contactEmail;
  // Hasta verificar un dominio propio en Resend, usar su remitente de pruebas.
  const from = process.env.CONTACT_FROM_EMAIL || "TAKYOFILMS Web <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Nombre", d.name],
    ["Email", d.email],
    ["Marca o proyecto", d.brand || "—"],
    ["Tipo de servicio", d.service],
  ];

  return {
    from,
    to: [to],
    reply_to: d.email,
    subject: `Nuevo contacto web: ${d.name}${d.brand ? ` (${d.brand})` : ""}`,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${d.message}`,
    html: `<table style="font-family:sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#7F82A3">${k}</td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(d.message)}</p>`,
  };
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
