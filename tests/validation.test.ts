import { describe, expect, it } from "vitest";
import { credentialsSchema, isValidTimeZone, profileSchema, safeNext } from "@/lib/validation";

describe("credenciales", () => {
  it("acepta un correo y una contraseña válidos y normaliza el correo", () => {
    const r = credentialsSchema.parse({ email: "  Ana@Correo.COM ", password: "12345678" });
    expect(r.email).toBe("ana@correo.com");
  });
  it("rechaza contraseñas cortas y correos inválidos", () => {
    expect(credentialsSchema.safeParse({ email: "ana@correo.com", password: "1234567" }).success).toBe(false);
    expect(credentialsSchema.safeParse({ email: "no-es-correo", password: "12345678" }).success).toBe(false);
  });
});

describe("perfil", () => {
  const base = { display_name: "", assistant_name: "  Emma ", locale: "es-CO", timezone: "America/Bogota" };
  it("recorta el nombre del asistente y convierte el nombre vacío en null", () => {
    const r = profileSchema.parse(base);
    expect(r.assistant_name).toBe("Emma");
    expect(r.display_name).toBeNull();
  });
  it("rechaza un nombre de asistente vacío o demasiado largo", () => {
    expect(profileSchema.safeParse({ ...base, assistant_name: "   " }).success).toBe(false);
    expect(profileSchema.safeParse({ ...base, assistant_name: "x".repeat(41) }).success).toBe(false);
  });
  it("valida zonas horarias e idiomas", () => {
    expect(isValidTimeZone("America/Bogota")).toBe(true);
    expect(isValidTimeZone("Marte/Olympus")).toBe(false);
    expect(profileSchema.safeParse({ ...base, timezone: "Marte/Olympus" }).success).toBe(false);
    expect(profileSchema.safeParse({ ...base, locale: "fr-FR" }).success).toBe(false);
  });
});

describe("redirecciones seguras", () => {
  it("solo permite rutas internas conocidas", () => {
    expect(safeNext("/perfil?saved=1")).toBe("/perfil?saved=1");
    expect(safeNext("https://malicioso.com")).toBe("/inicio");
    expect(safeNext("//malicioso.com")).toBe("/inicio");
    expect(safeNext(undefined)).toBe("/inicio");
  });
});
