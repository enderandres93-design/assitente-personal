"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

export function NavLinks({ items, variant }: { items: NavItem[]; variant: "side" | "bottom" }) {
  const path = usePathname();
  return (
    <ul className={variant === "side" ? "flex flex-col gap-1" : "grid grid-cols-6"}>
      {items.map((i) => {
        const active = path === i.href;
        return (
          <li key={i.href}>
            <Link
              href={i.href}
              aria-current={active ? "page" : undefined}
              className={
                variant === "side"
                  ? `block rounded-xl px-4 py-2.5 text-sm ${active ? "bg-elevated text-ink" : "text-mute hover:text-ink"}`
                  : `block py-3 text-center text-[11px] ${active ? "text-accent underline underline-offset-4" : "text-mute"}`
              }
            >
              {i.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
