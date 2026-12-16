import { Orb } from "@/components/Orb";
import { getSessionProfile } from "@/lib/data";

const cards = [
  { title: "Hablar con tu asistente", note: "La IA aún no está conectada. Se activa en la etapa 3.", stage: 3 },
  { title: "Tareas de hoy", note: "Crear y completar tareas llega en la etapa 4.", stage: 4 },
  { title: "Recordatorios y eventos próximos", note: "La agenda manual llega en la etapa 4.", stage: 4 },
];

export default async function Inicio() {
  const { profile } = await getSessionProfile();
  const name = profile?.display_name;
  return (
    <div className="space-y-8">
      <header className="flex flex-col items-center gap-4 text-center">
        <Orb size={130} />
        <h1 className="text-2xl font-semibold">{name ? `Hola, ${name}.` : "Hola."} Soy {profile?.assistant_name ?? "tu asistente"}.</h1>
        <p className="text-sm text-mute">Estás en la etapa 1: cuenta, perfil y base de datos listos.</p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.title} className="rounded-2xl border border-white/10 bg-surface p-4">
            <p className="font-medium">{c.title}</p>
            <p className="mt-1 text-sm text-mute">{c.note}</p>
            <span className="mt-3 inline-block rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-mute">No disponible · etapa {c.stage}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
