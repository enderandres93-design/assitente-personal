import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = { title: "Asistente Personal", description: "Tu asistente personal con IA: conversa, organiza tu día y actúa con tu autorización." };
export const viewport: Viewport = { themeColor: "#090B10", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
