import Link from "next/link";
import { signIn, signUp } from "@/app/actions";
import { getT } from "@/i18n";

const field = "mt-1 w-full rounded-xl border border-white/10 bg-surface px-4 py-3";

export function AuthForm({ mode, error, info }: { mode: "login" | "register"; error?: string; info?: string }) {
  const t = getT("es");
  const login = mode === "login";
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
      <h1 className="text-2xl font-semibold">{login ? t("signIn") : t("signUp")}</h1>
      {info && <p role="status" className="mt-4 rounded-xl border border-accent/30 bg-elevated px-4 py-3 text-sm">{info}</p>}
      {error && <p role="alert" className="mt-4 rounded-xl border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm">{error}</p>}
      <form action={login ? signIn : signUp} className="mt-6 space-y-4">
        <label className="block text-sm"><span className="text-mute">{t("email")}</span>
          <input name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className="block text-sm"><span className="text-mute">{t("password")}</span>
          <input name="password" type="password" required minLength={8} autoComplete={login ? "current-password" : "new-password"} className={field} /></label>
        <button className="w-full rounded-xl bg-accent px-4 py-3 font-medium text-bg hover:opacity-90">{login ? t("signIn") : t("signUp")}</button>
      </form>
      <p className="mt-6 text-sm text-mute">
        {login ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
        <Link className="text-accent underline" href={login ? "/registro" : "/login"}>{login ? t("signUp") : t("signIn")}</Link>
      </p>
    </main>
  );
}
