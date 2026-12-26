import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { SceneFilters } from "@/components/sections/service-scenes";
import { getSettings } from "@/cms/content";
import { PreviewBar } from "@/components/layout/preview-bar";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const generateMetadata = async (): Promise<Metadata> => ({
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  icons: {
    icon: { url: "/brand/icons/icon-96.png", type: "image/png", sizes: "96x96" },
    apple: "/brand/icons/apple-icon-180.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    images: [{ url: "/og/hybrid-monks.png", width: 1200, height: 630, alt: "Hybrid Monks" }],
  },
  twitter: { card: "summary_large_image" },
  verification: { google: (await getSettings()).search?.googleVerification || undefined },
});

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SceneFilters />
        {children}
        <PreviewBar />
      </body>
    </html>
  );
}
