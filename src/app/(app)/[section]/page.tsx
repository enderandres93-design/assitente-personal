import { notFound } from "next/navigation";

const SECTIONS: Record<string, { title: string; stage: number; text: string }> = {
  hablar: { title: "Hablar", stage: 3, text: "El chat con IA y la voz se activan en las etapas 3 y 5. Hasta entonces esta pantalla no finge ninguna conversación." },
  agenda: { title: "Agenda", stage: 4, text: "Aquí vivirán tus eventos creados a mano y los próximos de la semana." },
  tareas: { title: "Tareas", stage: 4, text: "Aquí podrás crear, editar, completar y borrar tareas y recordatorios." },
  actividad: { title: "Actividad", stage: 6, text: "Aquí verás cada acción solicitada, su estado y si requiere tu confirmación." },
};

export default function Section({ params }: { params: { section: string } }) {
  const s = SECTIONS[params.section];
  if (!s) notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{s.title}</h1>
      <p className="text-mute">{s.text}</p>
      <span className="inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-mute">No disponible · etapa {s.stage}</span>
    </div>
  );
}
