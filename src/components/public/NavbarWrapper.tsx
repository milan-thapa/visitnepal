import { prisma } from "@/lib/prisma";
import Navbar from "./Navbar";

export default async function NavbarWrapper() {
  const navItems = await prisma.navigationItem.findMany({
    where: { 
      parentId: null,
      href: { not: "/" }, // Exclude home navigation
    },
    orderBy: { order: "asc" },
    include: {
      children: {
        orderBy: { order: "asc" },
      },
    },
  });

  const destinations = await prisma.destination.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  const thingsToDoCategories = await prisma.thingsToDoCategory.findMany({
    orderBy: { order: "asc" },
    include: {
      items: { orderBy: { order: "asc" } },
    },
  });

  const siteSettings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
  });

  return (
    <Navbar 
      navItems={navItems} 
      destinations={destinations} 
      thingsToDoCategories={thingsToDoCategories}
      logoUrl={siteSettings?.logoUrl ?? undefined}
      siteName={siteSettings?.siteName ?? undefined}
    />
  );
}
