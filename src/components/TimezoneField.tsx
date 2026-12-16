"use client";
import { useEffect, useState } from "react";

/** Detecta la zona horaria del navegador y deja que el usuario la confirme o la cambie. */
export function TimezoneField({ defaultValue, label }: { defaultValue: string; label: string }) {
  const [value, setValue] = useState(defaultValue);
  const [zones, setZones] = useState<string[]>([]);
  useEffect(() => {
    try {
      if (defaultValue === "America/Bogota") setValue(Intl.DateTimeFormat().resolvedOptions().timeZone || defaultValue);
      setZones(typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : []);
    } catch { /* se mantiene el valor por defecto */ }
  }, [defaultValue]);
  return (
    <label className="block text-sm">
      <span className="text-mute">{label}</span>
      <input name="timezone" list="zones" value={value} onChange={(e) => setValue(e.target.value)} required
        className="mt-1 w-full rounded-xl border border-white/10 bg-surface px-4 py-3" />
      <datalist id="zones">{zones.map((z) => <option key={z} value={z} />)}</datalist>
    </label>
  );
}
