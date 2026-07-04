import Image from "next/image";
import Link from "next/link";
import { MapPin, Mountain, Calendar, Building2 } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600 // Revalidate every hour


export default async function EightThousandersPage() {
  const peaks = await prisma.eightThousander.findMany({
    orderBy: { order: "asc" },
  });
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/everest_mountains.png"
            alt="Eight Thousanders"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Eight Thousanders of Nepal
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Nepal is home to 8 of the 14 highest peaks in the world, all exceeding 8,000 meters in elevation
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mountain className="h-5 w-5" />
                <span>{peaks.length} Peaks</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>Since 1950</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>Himalayan Range</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Peaks Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {peaks.length} Eight Thousanders
            </h2>
            <p className="text-base text-gray-600">
              World's highest peaks in Nepal
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {peaks.map((peak) => (
            <Link
              key={peak.id}
              href={`/eight-thousanders/${peak.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={peak.imageUrl}
                    alt={peak.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-base mb-1 line-clamp-1">{peak.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-600 text-sm">
                    {peak.height}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
