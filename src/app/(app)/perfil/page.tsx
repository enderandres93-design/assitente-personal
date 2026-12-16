import { redirect } from "next/navigation";
import { signOut } from "@/app/actions";
import { ProfileForm } from "@/components/ProfileForm";
import { getT } from "@/i18n";
import { getSessionProfile } from "@/lib/data";

export default async function Perfil({ searchParams }: { searchParams: { error?: string; saved?: string } }) {
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/login");
  const t = getT(profile.locale);
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">{t("profile")}</h1>
      {searchParams.saved && <p role="status" className="rounded-xl border border-accent/30 bg-elevated px-4 py-3 text-sm">Cambios guardados.</p>}
      <ProfileForm profile={profile} next="/perfil?saved=1" submitLabel={t("save")} error={searchParams.error} />
      <section className="rounded-2xl border border-white/10 bg-surface p-5 text-sm">
        <h2 className="font-medium">Cuenta y privacidad</h2>
        <p className="mt-2 text-mute">Sesión iniciada como {user.email}.</p>
        <p className="mt-1 text-mute">Memoria guardada: aún no hay. Permisos conectados: ninguno ({t("notConnected")}).</p>
        <form action={signOut} className="mt-4"><button className="rounded-xl border border-white/15 px-4 py-2">{t("signOut")}</button></form>
      </section>
    </div>
  );
}
