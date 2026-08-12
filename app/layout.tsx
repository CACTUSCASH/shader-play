import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shader Play — 50,000 particles you can play with",
  description: "Interactive GPU-driven particle playground. Tune gravity, spread, colour, size in real time.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
