import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const sql = readFileSync(path.resolve(__dirname, "../supabase/migrations/0001_init.sql"), "utf8");
const tables = [...sql.matchAll(/create table public\.(\w+)/g)].map((m) => m[1]);

/**
 * Prueba ESTÁTICA de la migración: comprueba que ninguna tabla queda sin RLS.
 * No sustituye una prueba de aislamiento real contra una base de datos (ver README, etapa 7).
 */
describe("migración SQL: seguridad", () => {
  it("define todas las tablas del modelo de datos", () => {
    expect(tables.sort()).toEqual(
      ["action_requests", "activity_logs", "calendar_events", "conversations", "explicit_memories", "messages", "profiles", "reminders", "tasks"].sort(),
    );
  });
  it.each(tables)("la tabla %s tiene RLS activado", (t) => {
    const explicit = new RegExp(`alter table public\\.${t} enable row level security`).test(sql);
    const inLoop = new RegExp(`array\\[[^\\]]*'${t}'[^\\]]*\\]`).test(sql) && sql.includes("enable row level security', t");
    const viaFormat = sql.includes("execute 'alter table public.activity_logs enable row level security'") && t === "activity_logs";
    expect(explicit || inLoop || viaFormat).toBe(true);
  });
  it("el usuario no puede marcar una acción externa como completada", () => {
    const upd = sql.split("\n").find((l) => l.includes("actions_update_own"))!;
    const ins = sql.split("\n").find((l) => l.includes("actions_insert_own"))!;
    expect(upd).not.toMatch(/succeeded|executing|failed/);
    expect(ins).not.toMatch(/succeeded|executing|failed/);
  });
  it("el registro de actividad no se puede editar ni borrar por el usuario", () => {
    expect(sql).not.toMatch(/on public\.activity_logs for (update|delete)/);
  });
});
