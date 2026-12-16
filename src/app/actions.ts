"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { credentialsSchema, profileSchema, safeNext } from "@/lib/validation";

function go(path: string, key: string, msg: string): never {
  redirect(`${path}?${key}=${encodeURIComponent(msg)}`);
}
const text = (f: FormData, k: string) => String(f.get(k) ?? "");

export async function signUp(f: FormData) {
  if (!isSupabaseConfigured()) go("/registro", "error", "Falta configurar Supabase. Revisa el README.");
  const p = credentialsSchema.safeParse({ email: text(f, "email"), password: text(f, "password") });
  if (!p.success) go("/registro", "error", p.error.issues[0].message);
  const { data, error } = await createClient().auth.signUp(p.data);
  if (error) go("/registro", "error", "No se pudo crear la cuenta: " + error.message);
  if (!data.session) go("/login", "info", "Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.");
  redirect("/onboarding");
}

export async function signIn(f: FormData) {
  if (!isSupabaseConfigured()) go("/login", "error", "Falta configurar Supabase. Revisa el README.");
  const p = credentialsSchema.safeParse({ email: text(f, "email"), password: text(f, "password") });
  if (!p.success) go("/login", "error", p.error.issues[0].message);
  const { error } = await createClient().auth.signInWithPassword(p.data);
  if (error) go("/login", "error", "Correo o contraseña incorrectos.");
  redirect("/inicio");
}

export async function signOut() {
  if (isSupabaseConfigured()) await createClient().auth.signOut();
  redirect("/");
}

export async function saveProfile(f: FormData) {
  const next = safeNext(f.get("next"));
  const back = next.startsWith("/perfil") ? "/perfil" : "/onboarding";
  const p = profileSchema.safeParse({
    display_name: text(f, "display_name"), assistant_name: text(f, "assistant_name"),
    locale: text(f, "locale"), timezone: text(f, "timezone"),
  });
  if (!p.success) go(back, "error", p.error.issues[0].message);
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.from("profiles").update({ ...p.data, onboarded: true }).eq("id", user.id);
  if (error) go(back, "error", "No se pudo guardar. Inténtalo de nuevo.");
  revalidatePath("/", "layout");
  redirect(next);
}
