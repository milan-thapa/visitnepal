import Image from "next/image";
import Link from "next/link";
import { MapPin, Mountain, ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function EightThousanderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const peak = await prisma.eightThousander.findUnique({
    where: { slug },
  });

  if (!peak) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <img
          src={peak.imageUrl}
          alt={peak.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-16">
          <Link
            href="/eight-thousanders"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 w-fit"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Eight Thousanders</span>
          </Link>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            {peak.name}
          </h1>
          <div className="flex items-center gap-2 text-white/90 text-lg">
            <Mountain className="h-6 w-6" />
            <span>Eight-Thousander Peak</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {peak.description || `${peak.name} is one of the world's highest peaks, exceeding 8,000 meters in elevation. It represents the pinnacle of mountaineering achievement.`}
          </p>
        </div>
      </div>
    </div>
  );
}
