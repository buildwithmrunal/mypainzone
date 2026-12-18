import type { Metadata, Viewport } from "next";
import { Anton, Manrope } from "next/font/google";
import "./globals.css";
import { AdminAuthProvider } from "@admin/components/AdminAuthProvider";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: {
    default: "Admin Portal | MY PAIN ZONE®",
    template: "%s | MY PAIN ZONE® Admin",
  },
  description: "Protected administration portal for MY PAIN ZONE®.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${anton.variable} ${manrope.variable}`}>
      <body className="bg-[#050505] font-body-md text-[#f4f4f5] antialiased selection:bg-[#fe7c01] selection:text-black">
        <AdminAuthProvider>{children}</AdminAuthProvider>
      </body>
    </html>
  );
}
