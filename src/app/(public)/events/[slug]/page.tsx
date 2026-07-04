import { Calendar, MapPin, Clock, Users, Share2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EventDetailContent from "./EventDetailContent";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await prisma.event.findUnique({
    where: { id: slug },
  });
  
  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  return {
    title: event.title,
    description: "Discover this exciting event in Nepal",
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await prisma.event.findUnique({
    where: { id: slug },
    include: {
      destination: true,
    },
  });

  if (!event) {
    notFound();
  }

  return <EventDetailContent event={event} />;
}
