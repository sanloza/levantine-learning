import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lebanese Arabic — Daily Practice",
  description: "Guided 25-minute daily routine for conversational Lebanese Arabic.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
