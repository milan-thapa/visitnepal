import type { Metadata } from "next";
import { Poppins, Playfair_Display, Caveat } from "next/font/google";
import "./globals.css";
import { prisma } from "@/lib/prisma";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
  });

  return {
    title: siteSettings?.siteName || "Visit Nepal",
    description: siteSettings?.siteDescription || "Discover the natural beauty, rich heritage, and lifetime experiences in Nepal.",
    icons: {
      icon: siteSettings?.faviconUrl || "/favicon.ico",
      shortcut: siteSettings?.faviconUrl || "/favicon.ico",
      apple: siteSettings?.faviconUrl || "/favicon.ico",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50 font-sans">{children}</body>
    </html>
  );
}
