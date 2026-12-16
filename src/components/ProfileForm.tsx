import { saveProfile } from "@/app/actions";
import { TimezoneField } from "@/components/TimezoneField";
import { getT } from "@/i18n";

type P = { display_name: string | null; assistant_name: string; locale: string; timezone: string };
const field = "mt-1 w-full rounded-xl border border-white/10 bg-surface px-4 py-3";

export function ProfileForm({ profile, next, submitLabel, error }: { profile: P; next: string; submitLabel: string; error?: string }) {
  const t = getT(profile.locale);
  return (
    <form action={saveProfile} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      {error && <p role="alert" className="rounded-xl border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm">{error}</p>}
      <label className="block text-sm"><span className="text-mute">{t("yourName")}</span>
        <input name="display_name" defaultValue={profile.display_name ?? ""} maxLength={60} className={field} autoComplete="name" /></label>
      <label className="block text-sm"><span className="text-mute">{t("assistantName")}</span>
        <input name="assistant_name" defaultValue={profile.assistant_name} required maxLength={40} className={field} /></label>
      <label className="block text-sm"><span className="text-mute">{t("language")}</span>
        <select name="locale" defaultValue={profile.locale} className={field}>
          <option value="es-CO">Español (Colombia)</option><option value="es">Español</option><option value="en-US">English (US)</option>
        </select></label>
      <TimezoneField defaultValue={profile.timezone} label={t("timezone")} />
      <button className="w-full rounded-xl bg-accent px-4 py-3 font-medium text-bg hover:opacity-90">{submitLabel}</button>
    </form>
  );
}
