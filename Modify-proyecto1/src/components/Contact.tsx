import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Phone, ArrowRight, Check, Copy, Mail, MessageCircle, Clock, ShieldCheck, Send } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { EMAIL, WHATSAPP_DISPLAY, WA_GENERIC, mailtoLink, sendLead, waLink } from "../config";

const PRODUCT_OPTIONS = ["MODIFY WEB", "MODIFY OPERATIONS", "MODIFY CUSTOM", "Aún no lo sé"];

export default function Contact() {
  const [product, setProduct] = useState("");
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState("");
    const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [honey, setHoney] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.badge) setProduct(detail.badge);
    };
    window.addEventListener("modify-product", handler);
    return () => window.removeEventListener("modify-product", handler);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const submit = async () => {
    const e: string[] = [];
    if (nombre.trim().length < 2) e.push("Indícanos tu nombre.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.push("Revisa tu correo electrónico.");
    if (telefono.replace(/\D/g, "").length < 9) e.push("Indícanos un teléfono de contacto (mín. 9 cifras).");
    setErrors(e);
    if (e.length || honey) return;
    setSending(true);
    const subject = `Contacto web — ${product || "Nuevo proyecto"} — ${nombre}`;
    const res = await sendLead(subject, {
      "Nombre": nombre,
      "Empresa": empresa || "—",
      "Email": email,
      "Teléfono": telefono,
      "Solución de interés": product || "—",
      "Mensaje": mensaje.trim() || "—",
      "Origen": "Formulario de contacto · web Modify",
    });
    setSending(false);
    setDelivered(res.ok);
    setSent(true);
    if (!res.ok) {
      const body = [`Hola Modify,`, ``, `• Nombre: ${nombre}`, `• Empresa: ${empresa || "—"}`, `• Email: ${email}`, `• Teléfono: ${telefono}`, `• Solución de interés: ${product || "—"}`, ``, `Mensaje:`, mensaje.trim() || "—"].join("\n");
      window.location.href = mailtoLink(subject, body);
    }
  };

  const waHref = nombre.trim()
    ? waLink(`Hola Modify, soy ${nombre}. Me interesa ${product || "una solución digital"}. ${mensaje.slice(0, 200)} Mi email: ${email || "—"}`)
    : WA_GENERIC;

  const inputCls =
    "w-full rounded-xl border border-white/15 bg-white/[.07] px-4 py-3 text-[14px] text-white outline-none placeholder:text-white/35 focus:border-[#86868B] focus:bg-white/[.1] focus:ring-4 focus:ring-[#111111]/20";

  return (
    <section id="contacto" className="relative overflow-hidden bg-[#111111] py-20 text-white md:py-28">
      <div className="bg-blueprint-light absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-white/[.06] blur-[110px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <Eyebrow dark>Contacto</Eyebrow>
            <h2 className="font-display mt-4 text-[36px] font-bold leading-[1.03] tracking-[-0.02em] md:text-[56px]">
              ¿Y si empezamos a mejorar <span className="accent-dark">tu negocio?</span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-white/65">
              Cuéntanos qué necesitas. Estudiaremos tu proyecto y encontraremos la mejor solución digital para tu negocio. Si aún no sabes qué necesitas, también escríbenos: te ayudamos a definirlo.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#solicitar" className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[15px] font-bold text-[#111111] transition-all hover:bg-[#333333] hover:text-white">
                Solicitar propuesta <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={waHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#22C15E] px-7 py-4 text-[15px] font-bold transition hover:brightness-110">
                <MessageCircle className="h-4.5 w-4.5 h-[18px] w-[18px]" /> WhatsApp
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[.05] p-5 backdrop-blur">
                <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-white/50"><Mail className="h-3.5 w-3.5" /> Email</p>
                <p className="mt-2 break-all text-[15px] font-bold">{EMAIL}</p>
                <div className="mt-3 flex gap-2">
                  <a href={`mailto:${EMAIL}`} className="flex-1 rounded-xl bg-white px-3 py-2.5 text-center text-[13px] font-bold text-[#111111] transition hover:bg-[#333333] hover:text-white">Escribir</a>
                  <button onClick={copyEmail} className="grid w-11 place-items-center rounded-xl border border-white/15 transition hover:bg-white/10" aria-label="Copiar correo">
                    {copied ? <Check className="h-4 w-4 text-[#22C15E]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                {copied && <p className="mt-2 text-[12px] font-semibold text-[#22C15E]">¡Copiado!</p>}
              </div>
              <div className="flex flex-col gap-3">
                <a href={waHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4 backdrop-blur transition hover:bg-white/10">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#22C15E]"><Phone className="h-5 w-5" /></span>
                  <span><span className="block text-[13.5px] font-bold">{WHATSAPP_DISPLAY}</span><span className="block text-[12.5px] text-white/55">WhatsApp directo</span></span>
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[.12] text-white"><Clock className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[13.5px] font-bold">Respuesta en 24–48 h</span>
                    <span className="block text-[12.5px] text-white/55">Laborables · Propuesta clara</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#22C15E]"><ShieldCheck className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[13.5px] font-bold">Sin compromiso</span>
                    <span className="block text-[12.5px] text-white/55">Tus datos solo para tu propuesta</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="solicitar" className="scroll-mt-24 rounded-[28px] bg-white p-6 text-[#111111] shadow-[0_40px_100px_-30px_rgba(17,17,17,.24)] md:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#F5F5F7]"><Check className="h-7 w-7 text-[#111111]" strokeWidth={3} /></span>
                    <h3 className="font-display mt-4 text-[22px] font-bold">{delivered ? "¡Mensaje enviado" : "¡Mensaje listo"}, {nombre.split(" ")[0]}!</h3>
                    <p className="mx-auto mt-2 max-w-[360px] text-[14px] text-[#777777]">{delivered ? "Tu mensaje ya está en nuestra bandeja. Te respondemos en menos de 48 h laborables." : "No hemos podido enviarlo automáticamente: hemos abierto tu correo con todo preparado. Pulsa enviar o escríbenos por WhatsApp."}</p>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      <button onClick={() => setSent(false)} className="rounded-2xl border border-[#E5E5E5] px-5 py-3 text-[14px] font-semibold">Editar mensaje</button>
                      <a href={waHref} target="_blank" rel="noreferrer" className="rounded-2xl bg-[#22C15E] px-5 py-3 text-[14px] font-bold text-white">Enviar por WhatsApp</a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 className="font-display text-[20px] font-bold">Escríbenos directamente</h3>
                    <p className="mt-1 text-[13.5px] text-[#777777]">Sin compromiso · Te respondemos con una propuesta clara.</p>
                    {errors.length > 0 && (
                      <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
                        {errors.map((e) => <p key={e}>• {e}</p>)}
                      </div>
                    )}
                    <form className="mt-4 grid gap-3" noValidate onSubmit={(ev) => { ev.preventDefault(); submit(); }}>
                      <div>
                        <p className="mb-2 text-[12.5px] font-bold">¿Qué solución te interesa? <span className="font-medium text-[#86868B]">(opcional)</span></p>
                        <div className="flex flex-wrap gap-2">
                          {PRODUCT_OPTIONS.map((o) => (
                            <button type="button" key={o} onClick={() => setProduct(o)} className={`rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition ${product === o ? "border-[#111111] bg-[#111111] text-white" : "border-[#E5E5E5] bg-[#F5F5F7] hover:border-[#111111]"}`}>
                              {o}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input name="name" autoComplete="name" aria-label="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre *" required className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:ring-4 focus:ring-[#111111]/10" />
                        <input name="org" autoComplete="organization" aria-label="Empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Empresa / negocio (opcional)" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:ring-4 focus:ring-[#111111]/10" />
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input type="email" name="email" autoComplete="email" inputMode="email" aria-label="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email *" required className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:ring-4 focus:ring-[#111111]/10" />
                        <input type="tel" name="tel" autoComplete="tel" inputMode="tel" aria-label="Teléfono" value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Teléfono *" required className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:ring-4 focus:ring-[#111111]/10" />
                      </div>
                      <textarea aria-label="Mensaje" value={mensaje} onChange={(e) => setMensaje(e.target.value)} rows={4} placeholder="Cuéntanos qué necesitas (opcional): tipo de negocio, objetivos y plazos…" className="w-full resize-none rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:ring-4 focus:ring-[#111111]/10" />
                      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
                      <p className="text-[12px] leading-relaxed text-[#777777]">* Solo nombre, email y teléfono son obligatorios. Al enviar aceptas que usemos tus datos únicamente para responder a tu solicitud.</p>
                      <button type="submit" disabled={sending} className="group inline-flex h-[54px] disabled:opacity-70 items-center justify-center gap-2 rounded-2xl bg-[#111111] text-[15px] font-bold text-white transition-all hover:bg-[#333333] hover:shadow-[0_16px_40px_-12px_rgba(17,17,17,.22)]">
                        {sending ? <>Enviando… <Loader2 className="h-4 w-4 animate-spin" /></> : <>Solicitar propuesta <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* hidden dark inputs style placeholder to keep bundle consistent */}
            <div className="hidden"><input className={inputCls} /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
