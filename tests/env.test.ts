import { describe, expect, it } from "vitest";
import { isValidConfig } from "@/lib/env";

describe("configuración de Supabase", () => {
  const key = "a".repeat(40);
  it("detecta cuando faltan las credenciales", () => {
    expect(isValidConfig("", "")).toBe(false);
    expect(isValidConfig("https://abc.supabase.co", "")).toBe(false);
  });
  it("acepta https y localhost, rechaza http remoto", () => {
    expect(isValidConfig("https://abc.supabase.co", key)).toBe(true);
    expect(isValidConfig("http://127.0.0.1:54321", key)).toBe(true);
    expect(isValidConfig("http://ejemplo.com", key)).toBe(false);
  });
});

import { afterEach, vi } from "vitest";
import { getSupabaseEnv, isSupabaseConfigured } from "@/lib/env";

describe("claves de Supabase", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("usa la clave publicable y, si no está, la anon", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://abc.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_" + "x".repeat(30));
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    expect(getSupabaseEnv().key.startsWith("sb_publishable_")).toBe(true);
    expect(isSupabaseConfigured()).toBe(true);
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "eyJ" + "y".repeat(40));
    expect(isSupabaseConfigured()).toBe(true);
  });
});
