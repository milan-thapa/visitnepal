import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const city = await prisma.city.findUnique({
    where: { slug },
  });

  if (!city) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <img
          src={city.imageUrl}
          alt={city.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-16">
          <Link
            href="/cities-towns"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 w-fit"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Cities and Towns</span>
          </Link>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            {city.name}
          </h1>
          <div className="flex items-center gap-2 text-white/90 text-lg">
            <MapPin className="h-6 w-6" />
            <span>City in Nepal</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {city.description || `${city.name} is a major urban center in Nepal, offering a unique blend of culture, heritage, and modern development.`}
          </p>
        </div>
      </div>
    </div>
  );
}
