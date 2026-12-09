"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useState } from "react";

import {
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const FIELDS: { name: ContactField; label: string; type?: string; autoComplete?: string; optional?: boolean }[] = [
  { name: "name", label: "Tu nombre", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "brand", label: "Marca o proyecto", autoComplete: "organization", optional: true },
];

export function ContactForm({ serviceOptions }: { serviceOptions: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState<{ text: string; simulated?: boolean } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const check = validateContact(values, serviceOptions);
    if (!check.ok) {
      setErrors(check.errors);
      form.querySelector<HTMLElement>(`[name="${Object.keys(check.errors)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as ContactResponse;
      if (data.ok) {
        setStatus("success");
        setFeedback({ text: data.message, simulated: data.simulated });
        form.reset();
      } else {
        setStatus("error");
        setErrors(data.errors ?? {});
        setFeedback({ text: data.error });
      }
    } catch {
      setStatus("error");
      setFeedback({ text: "No pudimos conectar. Revisa tu conexión e inténtalo de nuevo." });
    }
  }

  const clearError = (name: ContactField) =>
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success"
          role="status"
          className="flex min-h-[420px] flex-col items-start justify-center gap-6 rounded-[2rem] border border-accent-warm/30 bg-bg-surface p-8 md:p-12"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-accent-warm text-bg-deep">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <p className="font-secondary text-xl leading-snug text-text-light md:text-2xl">{feedback?.text}</p>
          {feedback?.simulated && (
            <p className="rounded-xl bg-bg-accent-dark px-4 py-3 font-body text-sm text-text-muted">
              Modo desarrollo: el mensaje se registró en la terminal del servidor y no se envió por correo.
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setFeedback(null);
            }}
            className="font-secondary text-[11px] tracking-[0.15em] text-accent-warm uppercase underline-offset-4 hover:underline"
          >
            Enviar otro mensaje
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={onSubmit}
          variants={container}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0 }}
          className="space-y-8"
        >
          {/* Campo trampa para bots: oculto para personas y lectores de pantalla */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Sitio web
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          {FIELDS.map((f) => (
            <motion.div key={f.name} variants={item}>
              <Field label={f.label} name={f.name} optional={f.optional} error={errors[f.name]}>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  required={!f.optional}
                  aria-invalid={!!errors[f.name]}
                  aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                  onInput={() => clearError(f.name)}
                  className={inputClass(!!errors[f.name])}
                />
              </Field>
            </motion.div>
          ))}

          <motion.div variants={item}>
            <Field label="Tipo de servicio" name="service" error={errors.service}>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  onChange={() => clearError("service")}
                  className={`${inputClass(!!errors.service)} appearance-none pr-10`}
                >
                  <option value="" disabled>
                    Elige una opción
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="bg-bg-surface text-text-light">
                      {s}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-1 size-4 -translate-y-1/2 text-text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </Field>
          </motion.div>

          <motion.div variants={item}>
            <Field label="Cuéntanos tu idea" name="message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                onInput={() => clearError("message")}
                className={`${inputClass(!!errors.message)} resize-none`}
              />
            </Field>
          </motion.div>

          <motion.div variants={item} className="flex flex-col items-start gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex items-center gap-3 rounded-full bg-accent-warm px-8 py-4 font-secondary text-xs tracking-[0.18em] text-bg-deep uppercase transition-transform hover:scale-[1.03] disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Enviando…" : "Enviar mensaje"}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
            <AnimatePresence>
              {status === "error" && feedback && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-body text-sm text-accent-warm"
                >
                  {feedback.text}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function inputClass(invalid: boolean) {
  return `w-full border-b bg-transparent pb-3 font-body text-lg text-text-light outline-none transition-colors placeholder:text-text-muted/50 focus:border-accent-warm ${
    invalid ? "border-accent-warm" : "border-text-light/20"
  }`;
}

function Field({
  label,
  name,
  optional,
  error,
  children,
}: {
  label: string;
  name: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group">
      <label
        htmlFor={name}
        className="mb-3 block font-secondary text-[10px] tracking-[0.2em] text-text-muted uppercase transition-colors group-focus-within:text-accent-warm"
      >
        {label}
        {optional && <span className="normal-case tracking-normal text-text-muted/60"> (opcional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${name}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 font-body text-sm text-accent-warm"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
