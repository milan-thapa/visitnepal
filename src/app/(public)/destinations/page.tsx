import DestinationCard from "@/components/public/DestinationCard";
import { prisma } from "@/lib/prisma";
import { MapPin, Mountain, Trees, Globe, Compass, Camera } from "lucide-react";
import { Region } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

export const revalidate = 3600 // Revalidate every hour


function DestinationsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="bg-gray-100 rounded-2xl h-80 animate-pulse" />
      ))}
    </div>
  );
}

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; tag?: string }>;
}) {
  const params = await searchParams;
  
  const destinations = await prisma.destination.findMany({
    where: {
      status: "PUBLISHED",
      ...(params.tag && {
        tags: {
          some: {
            name: params.tag
          }
        }
      }),
    },
    include: {
      tags: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const categories = [
    { id: "", name: "All", icon: MapPin },
    { id: "Trekking", name: "Trekking", icon: Mountain },
    { id: "Adventure", name: "Adventure", icon: Mountain },
    { id: "Heritage", name: "Heritage", icon: Mountain },
    { id: "Culture", name: "Culture", icon: Mountain },
    { id: "Lakes", name: "Lakes", icon: MapPin },
    { id: "Pilgrimage", name: "Pilgrimage", icon: MapPin },
    { id: "Wildlife", name: "Wildlife", icon: Trees },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero_nepal_mountains.png"
            alt="Nepal Destinations"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Destinations
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl">
              Explore the diverse landscapes and cultural treasures of Nepal
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{destinations.length} Destinations</span>
              </div>
              <div className="flex items-center gap-2">
                <Mountain className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>7 Regions</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Unforgettable Experiences</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = params.tag === category.id;
            return (
              <Link
                key={category.id}
                href={`/destinations${category.id ? `?tag=${category.id}` : ''}`}
                className={`group flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 border ${
                  isActive
                    ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-black transition-colors'}`} />
                <span className="font-medium text-xs sm:text-sm">{category.name}</span>
              </Link>
            );
          })}
          
          {params.tag && (
            <Link
              href="/destinations"
              className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:border-red-300 hover:shadow-md"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="font-medium text-xs sm:text-sm">Clear Filter</span>
            </Link>
          )}
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
              {destinations.length} {destinations.length === 1 ? 'Destination' : 'Destinations'}
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Browse by category or explore all destinations
            </p>
          </div>
        </div>

        <Suspense fallback={<DestinationsSkeleton />}>
          {destinations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {destinations.map((destination, index) => (
                <div
                  key={destination.id}
                  className="group"
                >
                  <DestinationCard destination={destination} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 sm:py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full mb-4 sm:mb-6">
                <MapPin className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">No destinations found</h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm sm:text-base">
                Try adjusting your filters or search terms to find what you're looking for.
              </p>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
