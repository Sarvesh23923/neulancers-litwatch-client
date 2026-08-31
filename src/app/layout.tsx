import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// JetBrains Mono was loaded via next/font/google, but that specific asset
// hash started 404ing on Google's CDN (confirmed on a clean rebuild, not a
// stale cache) — dropped rather than chased, since globals.css's
// --font-mono-app already falls back to "SFMono-Regular", Consolas,
// monospace, so mono text (IDs, amounts, GSTINs) still renders fine without
// a build-time network dependency on a single external asset.

export const metadata: Metadata = {
  title: "Neulancers LitWatch",
  description: "Neulancers LitWatch",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      {/* suppressHydrationWarning on both tags here, not "fixed" upstream —
          this mismatch is caused by browser extensions (Grammarly's
          data-gr-ext-installed / data-new-gr-c-s-check-loaded on <body>,
          QuillBot's data-qb-installed on <html>, etc.) patching the DOM
          before React hydrates. Nothing in this app writes those
          attributes, so there's no code path to change; suppressing is the
          documented fix for exactly this case */}
      <body id="app" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
