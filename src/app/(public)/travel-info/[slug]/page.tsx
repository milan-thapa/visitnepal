import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Info } from "lucide-react";
import Link from "next/link";
import TravelInfoContent from "./TravelInfoContent";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const travelInfo = await prisma.travelInfo.findUnique({
    where: { slug },
  });
  
  if (!travelInfo) {
    return {
      title: "Travel Info Not Found",
    };
  }

  return {
    title: travelInfo.title,
    description: (travelInfo.content as any)?.introduction || "Travel information for Nepal",
  };
}

export default async function TravelInfoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const travelInfo = await prisma.travelInfo.findUnique({
    where: { slug },
  });

  if (!travelInfo) {
    notFound();
  }

  return <TravelInfoContent travelInfo={travelInfo} />;
}
