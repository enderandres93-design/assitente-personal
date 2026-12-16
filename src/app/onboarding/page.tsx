import { redirect } from "next/navigation";
import { Orb } from "@/components/Orb";
import { ProfileForm } from "@/components/ProfileForm";
import { getT } from "@/i18n";
import { isSupabaseConfigured } from "@/lib/env";
import { getSessionProfile } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Onboarding({ searchParams }: { searchParams: { error?: string } }) {
  if (!isSupabaseConfigured()) redirect("/");
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/login");
  if (profile.onboarded) redirect("/inicio");
  const t = getT(profile.locale);
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-6 py-10">
      <Orb size={110} />
      <h1 className="text-center text-2xl font-semibold">{t("onboardingTitle")}</h1>
      <p className="text-center text-sm text-mute">Elige cómo se llamará tu asistente y tus preferencias básicas. Podrás cambiarlas cuando quieras.</p>
      <ProfileForm profile={profile} next="/inicio" submitLabel={t("continue")} error={searchParams.error} />
    </main>
  );
}
