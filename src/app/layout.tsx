import type { Metadata, Viewport } from "next";
import { Anton, Manrope, Alex_Brush, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_CONFIG, SITE_CONTENT } from "@/lib/content";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const alexBrush = Alex_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alex-brush",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONTENT.brand.name} — Brand Vision & Sports Nutrition`,
    template: `%s`,
  },
  description:
    "MyPainZone — elite training discipline, sports nutrition, and high-purity supplements built with purpose.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark scroll-smooth ${anton.variable} ${manrope.variable} ${alexBrush.variable} ${playfairDisplay.variable}`}
    >
      <body className="bg-[#050505] font-body-md text-[#f4f4f5] antialiased selection:bg-[#fe7c01] selection:text-black">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
