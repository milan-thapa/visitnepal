import { prisma } from "@/lib/prisma";
import TravelInfoClient from "./TravelInfoClient";

export default async function TravelInfoPage() {
  const travelInfo = await prisma.travelInfo.findMany({
    orderBy: [{ category: "asc" }, { order: "asc" }],
  });

  return <TravelInfoClient initialData={travelInfo} />;
}
