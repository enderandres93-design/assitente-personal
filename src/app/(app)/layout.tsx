import { redirect } from "next/navigation";
import { NavLinks } from "@/components/NavLinks";
import { getT } from "@/i18n";
import { isSupabaseConfigured } from "@/lib/env";
import { getSessionProfile } from "@/lib/data";

export const dynamic = "force-dynamic"; // depende de la sesión: nunca se guarda en caché

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) redirect("/");
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/login");
  if (!profile.onboarded) redirect("/onboarding");
  const t = getT(profile.locale);
  const items = [
    { href: "/inicio", label: t("home") }, { href: "/hablar", label: t("talk") }, { href: "/agenda", label: t("agenda") },
    { href: "/tareas", label: t("tasks") }, { href: "/actividad", label: t("activity") }, { href: "/perfil", label: t("profile") },
  ];
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-surface/60 p-5 md:block">
        <p className="mb-6 px-4 text-sm font-medium text-accent">{profile.assistant_name}</p>
        <nav aria-label="Principal"><NavLinks items={items} variant="side" /></nav>
      </aside>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-28 pt-8 md:pb-10">{children}</main>
      <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 border-t border-white/10 bg-surface/95 backdrop-blur md:hidden">
        <NavLinks items={items} variant="bottom" />
      </nav>
    </div>
  );
}
