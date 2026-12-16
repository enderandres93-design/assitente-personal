import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnv } from "@/lib/env";

/** Cliente de Supabase para el servidor (usa la sesión del usuario; RLS aplica siempre). */
export function createClient() {
  const store = cookies();
  const { url, key } = getSupabaseEnv();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          /* se ignora cuando se llama desde un Server Component: el middleware refresca la sesión */
        }
      },
    },
  });
}
