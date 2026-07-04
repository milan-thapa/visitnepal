import { prisma } from "@/lib/prisma";
import Footer from "./Footer";

export default async function FooterWrapper() {
  const raw = await prisma.siteSettings.findUnique({
    where: { id: 1 },
    select: {
      siteName: true,
      socialLinks: true,
      footerLinks: true,
      footerCopyright: true,
    },
  });

  // Safely cast the Json socialLinks field to the shape Footer expects
  const socialLinks =
    raw?.socialLinks && typeof raw.socialLinks === "object" && !Array.isArray(raw.socialLinks)
      ? (raw.socialLinks as {
          facebook?: string | null;
          twitter?: string | null;
          instagram?: string | null;
          youtube?: string | null;
        })
      : null;

  const footerLinks =
    raw?.footerLinks && typeof raw.footerLinks === "object" && !Array.isArray(raw.footerLinks)
      ? (raw.footerLinks as { findUsOn?: { name: string; href: string }[]; visitNepal?: { name: string; href: string }[] })
      : null;

  const siteSettings = raw
    ? {
        siteName: raw.siteName,
        socialLinks,
        footerLinks,
        footerCopyright: raw.footerCopyright,
      }
    : null;

  return <Footer siteSettings={siteSettings} />;
}
