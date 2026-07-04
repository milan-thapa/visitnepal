import Image from "next/image";
import Link from "next/link";
import { MapPin, Mountain, Building2, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600 // Revalidate every hour


export default async function MidHillsPage() {
  const regions = await prisma.midHillRegion.findMany({
    orderBy: { order: "asc" },
  });
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero_nepal_mountains.png"
            alt="Mid Hills"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Mid Hills of Nepal
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Explore the beautiful mid-hill regions of Nepal, featuring terraced fields, traditional villages, and panoramic mountain views
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mountain className="h-5 w-5" />
                <span>{regions.length} Regions</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                <span>Traditional Culture</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>Across Nepal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Regions Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {regions.length} Mid Hill Regions
            </h2>
            <p className="text-base text-gray-600">
              Beautiful hill regions across Nepal
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {regions.map((region) => (
            <Link
              key={region.id}
              href={`/mid-hills/${region.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={region.imageUrl}
                    alt={region.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-base mb-1 line-clamp-1">{region.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-600 text-sm">
                    {region.province}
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
