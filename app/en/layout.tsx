import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alkredi — Web & AI",
  description: "Bilingual landing page (AR/EN) — Next.js + Tailwind.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  // ممنوع وضع <html> و <body> داخل layout متداخل في Next.js App Router
  return <>{children}</>;
}
