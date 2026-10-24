import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMAI — Experiências Turísticas",
  description:
    "Passeios de barco, buggy, mergulho e city tours em Arraial do Cabo, Cabo Frio, Búzios e Rio de Janeiro.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
