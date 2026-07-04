import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, Mountain } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600 // Revalidate every hour


export default async function ProvincesPage() {
  const provinces = await prisma.province.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero_nepal_mountains.png"
            alt="Nepal Mountains"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Provinces of Nepal
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Explore Nepal's seven federal provinces, each with unique culture, geography, and attractions
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mountain className="h-5 w-5" />
                <span>7 Provinces</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>77 Districts</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>147,516 km²</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Provinces Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {provinces.length} Federal Provinces
            </h2>
            <p className="text-base text-gray-600">
              Administrative divisions of Nepal
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {provinces.map((province) => (
            <Link
              key={province.id}
              href={`/provinces/${province.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  {province.imageUrl ? (
                    <img
                      src={province.imageUrl}
                      alt={province.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                      <Mountain className="w-16 h-16 text-blue-300" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-base mb-1 line-clamp-1">{province.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-600 text-sm">
                    Federal Province of Nepal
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
