import { z } from "zod";

export const LOCALES = ["es-CO", "es", "en-US"] as const;
export type AppLocale = (typeof LOCALES)[number];

export function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email("Escribe un correo válido").max(254),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").max(72, "La contraseña es demasiado larga"),
});

export const profileSchema = z.object({
  display_name: z.string().trim().max(60, "Máximo 60 caracteres").optional().transform((v) => (v ? v : null)),
  assistant_name: z.string().trim().min(1, "Escribe un nombre para tu asistente").max(40, "Máximo 40 caracteres"),
  locale: z.enum(LOCALES, { errorMap: () => ({ message: "Idioma no disponible" }) }),
  timezone: z.string().refine(isValidTimeZone, "Zona horaria no válida"),
});
export type ProfileInput = z.infer<typeof profileSchema>;

/** Solo se permite volver a rutas internas conocidas (evita redirecciones abiertas). */
export function safeNext(next: unknown, fallback = "/inicio"): string {
  const allowed = ["/inicio", "/perfil", "/perfil?saved=1"];
  return typeof next === "string" && allowed.includes(next) ? next : fallback;
}
