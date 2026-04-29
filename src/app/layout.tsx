import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Offmenu Replica",
  description:
    "Motion-forward studio landing page replica with GSAP and smooth scrolling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] font-sans">
        {children}
      </body>
    </html>
  );
}
