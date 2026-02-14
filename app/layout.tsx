import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DoomScroll AI",
  description: "YouTube-like doomscroll feed of AI-generated playable games"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
