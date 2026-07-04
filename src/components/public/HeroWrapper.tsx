import { prisma } from "@/lib/prisma";
import Hero from "./Hero";

export default async function HeroWrapper() {
  const siteSettings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
  });

  return <Hero siteSettings={siteSettings} />;
}
