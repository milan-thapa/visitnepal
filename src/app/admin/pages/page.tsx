import { prisma } from "@/lib/prisma";
import PagesClient from "./PagesClient";

export default async function PagesPage() {
  const pages = await prisma.page.findMany({ orderBy: { updatedAt: "desc" } });
  return <PagesClient initialData={pages} />;
}
