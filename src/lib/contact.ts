/**
 * Validación compartida del formulario de contacto (cliente y /api/contact).
 */
import type { Service } from "@/types/content";

/** Opciones de «Tipo de servicio»: los servicios del CMS + «Otro». */
export const serviceOptions = (services: Service[]) => [...services.map((s) => s.title), "Otro"];

export interface ContactPayload {
  name: string;
  email: string;
  brand: string;
  service: string;
  message: string;
}

export type ContactField = keyof ContactPayload;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactResponse =
  | { ok: true; simulated?: boolean; message: string }
  | { ok: false; error: string; errors?: ContactErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateContact(
  input: Record<string, unknown>,
  allowedServices: string[],
):
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: ContactErrors } {
  const data: ContactPayload = {
    name: str(input.name),
    email: str(input.email),
    brand: str(input.brand),
    service: str(input.service),
    message: str(input.message),
  };
  const errors: ContactErrors = {};

  if (data.name.length < 2) errors.name = "Cuéntanos tu nombre.";
  else if (data.name.length > 100) errors.name = "El nombre es demasiado largo.";

  if (!EMAIL_RE.test(data.email) || data.email.length > 200) errors.email = "Escribe un email válido.";

  if (data.brand.length > 120) errors.brand = "Máximo 120 caracteres.";

  if (!allowedServices.includes(data.service)) errors.service = "Elige un tipo de servicio.";

  if (data.message.length < 10) errors.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  else if (data.message.length > 3000) errors.message = "Máximo 3000 caracteres.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
