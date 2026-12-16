import Link from "next/link";
import { Orb } from "@/components/Orb";
import { getT } from "@/i18n";
import { isSupabaseConfigured } from "@/lib/env";

export default function Welcome() {
  const t = getT("es");
  const ok = isSupabaseConfigured();
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-8 px-6 text-center">
      <Orb state={ok ? "idle" : "error"} size={190} />
      <h1 className="text-3xl font-semibold tracking-tight">{t("appName")}</h1>
      <p className="text-mute">{t("tagline")}</p>
      {ok ? (
        <div className="flex gap-3">
          <Link href="/registro" className="rounded-xl bg-accent px-6 py-3 font-medium text-bg">{t("signUp")}</Link>
          <Link href="/login" className="rounded-xl border border-white/15 px-6 py-3">{t("signIn")}</Link>
        </div>
      ) : (
        <div role="status" className="rounded-2xl border border-white/10 bg-surface p-5 text-left text-sm">
          <p className="font-medium">{t("notConfigured")}</p>
          <p className="mt-2 text-mute">Faltan las credenciales de Supabase. Copia <code>.env.example</code> a <code>.env.local</code>, completa <code>NEXT_PUBLIC_SUPABASE_URL</code> y <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>, ejecuta la migración SQL y reinicia la app. Los pasos están en el README.</p>
        </div>
      )}
    </main>
  );
}
