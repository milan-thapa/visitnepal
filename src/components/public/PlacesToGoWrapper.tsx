import { prisma } from "@/lib/prisma";
import PlacesToGo from "./PlacesToGo";

export default async function PlacesToGoWrapper() {
  const categories = await prisma.placesToGoCategory.findMany({
    orderBy: { order: "asc" },
    include: {
      items: { orderBy: { order: "asc" } },
    },
  });

  return <PlacesToGo categories={categories} />;
}
