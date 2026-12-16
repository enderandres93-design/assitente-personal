/** ¿Hay credenciales de Supabase válidas? Si no, la app muestra «Necesita configuración» en vez de fallar. */
export function isValidConfig(url: string, key: string): boolean {
  try {
    const u = new URL(url);
    const secureOrLocal = u.protocol === "https:" || u.hostname === "localhost" || u.hostname === "127.0.0.1";
    return secureOrLocal && key.trim().length > 20;
  } catch {
    return false;
  }
}
/** Lee la URL y la clave pública. Acepta la clave nueva (publishable, sb_publishable_...) o la antigua (anon). */
export function getSupabaseEnv() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  };
}
export const isSupabaseConfigured = () => {
  const { url, key } = getSupabaseEnv();
  return isValidConfig(url, key);
};
