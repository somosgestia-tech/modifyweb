/**
 * Configuración central de contacto de Modify.
 * Cambia aquí el correo o el WhatsApp y se actualiza en toda la web.
 */
export const EMAIL = "somosgestia@gmail.com";
export const WHATSAPP_NUMBER = "34663875131"; // formato internacional, sin "+"
export const WHATSAPP_DISPLAY = "+34 663 87 51 31";

/** Envío directo de formularios al correo (FormSubmit, sin servidor propio). */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA_GENERIC = waLink("Hola Modify, quiero información sobre un proyecto.");
export const WA_DOUBT = waLink("Hola Modify, tengo una duda sobre mi proyecto.");

export function mailtoLink(subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type SendResult = { ok: true } | { ok: false };

/**
 * Envía el formulario directamente al correo de Modify.
 * Devuelve ok:false si la red falla para que la interfaz ofrezca el plan B (correo / WhatsApp).
 */
export async function sendLead(subject: string, fields: Record<string, string>): Promise<SendResult> {
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _replyto: fields["Email"] ?? "",
        ...fields,
      }),
    });
    if (!res.ok) return { ok: false };
    const data = await res.json().catch(() => ({}));
    if (data && (data.success === "false" || data.success === false)) return { ok: false };
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
