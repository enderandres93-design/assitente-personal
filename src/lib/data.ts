import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type Profile = { id: string; display_name: string | null; assistant_name: string; locale: string; timezone: string; onboarded: boolean };
export const DEFAULT_PROFILE: Omit<Profile, "id"> = { display_name: null, assistant_name: "Asistente", locale: "es-CO", timezone: "America/Bogota", onboarded: false };

/** Usuario y perfil de la sesión actual (una sola consulta por petición). RLS limita el acceso al propio usuario. */
export const getSessionProfile = cache(async () => {
  if (!isSupabaseConfigured()) return { user: null, profile: null }; // sin credenciales no se consulta nada
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null };
  const { data } = await supabase.from("profiles").select("id, display_name, assistant_name, locale, timezone, onboarded").eq("id", user.id).maybeSingle();
  return { user, profile: (data as Profile | null) ?? { id: user.id, ...DEFAULT_PROFILE } };
});
