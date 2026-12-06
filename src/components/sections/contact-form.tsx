"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { formEndpoint, siteConfig } from "@/config/site";
import { contactForm as t } from "@/content/ui";
import { services } from "@/content/services";
import { Button, ButtonArrow } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type Values = { name: string; email: string; phone: string; service: string; message: string; privacy: boolean };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", email: "", phone: "", service: "", message: "", privacy: false };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = t.fields.name.error;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = t.fields.email.error;
  if (v.phone.trim() && !/^[+()\d\s.-]{9,20}$/.test(v.phone.trim())) e.phone = t.fields.phone.error;
  if (!v.service) e.service = t.fields.service.error;
  if (v.message.trim().length < 10) e.message = t.fields.message.error;
  if (!v.privacy) e.privacy = t.fields.privacy.error;
  return e;
}

const inputBase =
  "w-full rounded-2xl bg-white/[0.04] px-4 text-[16px] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-[box-shadow,background-color] duration-150 placeholder:text-subtle hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)] focus:bg-white/[0.06] focus:shadow-[inset_0_0_0_1.5px_var(--color-accent)] focus:outline-none sm:text-[15px]";

/**
 * Formulario de contacto.
 * - Con NEXT_PUBLIC_FORM_ENDPOINT (p. ej. Formspree) envía los datos por fetch.
 * - Sin él, abre el programa de correo con el mensaje ya redactado.
 */
export function ContactForm({ className }: { className?: string }) {
  const id = useId();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  // Preseleccionar el servicio si se llega con ?servicio=slug
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("servicio");
    const match = services.find((s) => s.slug === slug);
    // Sincroniza con la URL (sistema externo) tras hidratar
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setValues((v) => ({ ...v, service: match.name }));
  }, []);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validate(next));
  };

  const blur = (key: keyof Values) => {
    setTouched((tch) => ({ ...tch, [key]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, service: true, message: true, privacy: true });
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    // Campo trampa anti-spam
    const honeypot = (e.currentTarget.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value;
    if (honeypot) return;

    if (!formEndpoint) {
      const body = `Nombre: ${values.name}\nEmail: ${values.email}\nTeléfono: ${values.phone || "-"}\nServicio: ${values.service}\n\n${values.message}`;
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        `Solicitud de demo · ${values.service}`,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          nombre: values.name,
          email: values.email,
          telefono: values.phone,
          servicio: values.service,
          mensaje: values.message,
          _subject: `Nueva solicitud web · ${values.service}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch {
      setStatus("error");
    }
  };

  const fieldError = (key: keyof Values) =>
    touched[key] && errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-[13px] text-[#ff9b85]">
        {errors[key]}
      </p>
    ) : null;

  const describedBy = (key: keyof Values) => (touched[key] && errors[key] ? `${id}-${key}-error` : undefined);

  return (
    <div className={cn("relative rounded-[1.75rem] card-surface p-6 sm:p-8", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div
            key="ok"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            role="status"
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
          >
            <span className="grid size-16 place-items-center rounded-full bg-accent-soft text-accent">
              <CircleCheck size={30} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-bold">{t.success.title}</h3>
            <p className="mt-3 max-w-sm text-muted">{t.success.description}</p>
            <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>
              {t.success.again}
            </Button>
          </m.div>
        ) : (
          <m.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            noValidate
            onSubmit={onSubmit}
            aria-describedby={`${id}-desc`}
          >
            <h3 className="text-2xl font-bold">{t.title}</h3>
            <p id={`${id}-desc`} className="mt-2 text-sm text-muted">
              {t.description}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium">
                  {t.fields.name.label}
                </label>
                <input
                  id={`${id}-name`}
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  onBlur={() => blur("name")}
                  placeholder={t.fields.name.placeholder}
                  aria-invalid={!!(touched.name && errors.name)}
                  aria-describedby={describedBy("name")}
                  className={cn(inputBase, "h-12")}
                />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium">
                  {t.fields.email.label}
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                  onBlur={() => blur("email")}
                  placeholder={t.fields.email.placeholder}
                  aria-invalid={!!(touched.email && errors.email)}
                  aria-describedby={describedBy("email")}
                  className={cn(inputBase, "h-12")}
                />
                {fieldError("email")}
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-medium">
                  {t.fields.phone.label} <span className="font-normal text-subtle">{t.fields.phone.optional}</span>
                </label>
                <input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  onBlur={() => blur("phone")}
                  placeholder={t.fields.phone.placeholder}
                  aria-invalid={!!(touched.phone && errors.phone)}
                  aria-describedby={describedBy("phone")}
                  className={cn(inputBase, "h-12")}
                />
                {fieldError("phone")}
              </div>
              <div>
                <label htmlFor={`${id}-service`} className="mb-1.5 block text-sm font-medium">
                  {t.fields.service.label}
                </label>
                <div className="relative">
                  <select
                    id={`${id}-service`}
                    name="service"
                    value={values.service}
                    onChange={(e) => set("service", e.target.value)}
                    onBlur={() => blur("service")}
                    aria-invalid={!!(touched.service && errors.service)}
                    aria-describedby={describedBy("service")}
                    className={cn(inputBase, "h-12 appearance-none pr-10", !values.service && "text-subtle")}
                  >
                    <option value="" disabled>
                      {t.fields.service.placeholder}
                    </option>
                    {t.fields.service.options.map((o) => (
                      <option key={o} value={o} className="bg-surface text-fg">
                        {o}
                      </option>
                    ))}
                  </select>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted">
                    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {fieldError("service")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-medium">
                  {t.fields.message.label}
                </label>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => set("message", e.target.value)}
                  onBlur={() => blur("message")}
                  placeholder={t.fields.message.placeholder}
                  aria-invalid={!!(touched.message && errors.message)}
                  aria-describedby={describedBy("message")}
                  className={cn(inputBase, "resize-y py-3 leading-relaxed")}
                />
                {fieldError("message")}
              </div>
            </div>

            {/* Campo trampa para bots (oculto a personas) */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                No rellenar
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="mt-5">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                <input
                  id={`${id}-privacy`}
                  type="checkbox"
                  checked={values.privacy}
                  onChange={(e) => set("privacy", e.target.checked)}
                  aria-invalid={!!(touched.privacy && errors.privacy)}
                  aria-describedby={describedBy("privacy")}
                  className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-[#ff6b4a]"
                />
                <span>
                  {t.fields.privacy.before}{" "}
                  <Link href="/privacidad" className="text-fg underline decoration-white/30 underline-offset-2 hover:decoration-accent">
                    {t.fields.privacy.link}
                  </Link>
                  .
                </span>
              </label>
              {fieldError("privacy")}
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full" disabled={status === "sending"}>
              {status === "sending" ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                  {t.sending}
                </>
              ) : (
                <>
                  {t.submit}
                  <ButtonArrow />
                </>
              )}
            </Button>

            <div aria-live="polite">
              {status === "error" && <p className="mt-4 rounded-xl bg-[#ff6b4a]/10 p-3 text-sm text-[#ffb3a3]">{t.error}</p>}
            </div>
            {!formEndpoint && <p className="mt-4 text-xs text-subtle">{t.notConfigured}</p>}
            <p className="mt-4 text-xs leading-relaxed text-subtle">{t.legalNote}</p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
