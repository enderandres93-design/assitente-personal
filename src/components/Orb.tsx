export type OrbState = "idle" | "listening" | "thinking" | "speaking" | "error";
const LABEL: Record<OrbState, string> = { idle: "En reposo", listening: "Escuchando", thinking: "Pensando", speaking: "Hablando", error: "Sin conexión" };

/** El estado se comunica también con texto, no solo con color/animación. */
export function Orb({ state = "idle", size = 160 }: { state?: OrbState; size?: number }) {
  return (
    <div className="flex flex-col items-center gap-3" role="img" aria-label={`Asistente: ${LABEL[state]}`}>
      <div className="orb" data-state={state} style={{ ["--orb" as string]: `${size}px` }} />
      <span className="text-xs tracking-wide text-mute">{LABEL[state]}</span>
    </div>
  );
}
