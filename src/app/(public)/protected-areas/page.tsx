import Image from "next/image";
import Link from "next/link";
import { MapPin, TreePine, Mountain, Calendar, Building2, Crosshair } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600 // Revalidate every hour


export default async function ProtectedAreasPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  
  const areas = await prisma.protectedArea.findMany({
    orderBy: { order: "asc" },
  });

  const filteredAreas = type 
    ? areas.filter(area => area.type.toLowerCase().replace(/\s+/g, '-') === type)
    : areas;
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-gray-900 text-white">
        <div className="absolute inset-0 opacity-30 bg-gradient-to-r from-green-500/20 to-emerald-500/20" />
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Protected Areas of Nepal
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Explore Nepal's network of national parks, wildlife reserves, and conservation areas protecting diverse ecosystems and endangered species
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <TreePine className="h-5 w-5" />
                <span>{filteredAreas.length} Protected Areas</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>Conservation Network</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>Across Nepal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/protected-areas"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${!type ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <TreePine className={`w-4 h-4 ${!type ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">All Areas</span>
          </a>
          <a
            href="/protected-areas?type=national-park"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'national-park' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <Mountain className={`w-4 h-4 ${type === 'national-park' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">National Parks</span>
          </a>
          <a
            href="/protected-areas?type=wildlife-reserve"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'wildlife-reserve' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <MapPin className={`w-4 h-4 ${type === 'wildlife-reserve' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">Wildlife Reserves</span>
          </a>
          <a
            href="/protected-areas?type=conservation-area"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'conservation-area' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <Building2 className={`w-4 h-4 ${type === 'conservation-area' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">Conservation Areas</span>
          </a>
          <a
            href="/protected-areas?type=hunting-reserve"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'hunting-reserve' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <Crosshair className={`w-4 h-4 ${type === 'hunting-reserve' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">Hunting Reserves</span>
          </a>
        </div>
      </div>

      {/* Protected Areas Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {filteredAreas.length} Protected Areas
            </h2>
            <p className="text-base text-gray-600">
              Nepal's network of conservation areas
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAreas.map((area) => (
            <Link
              key={area.id}
              href={`/protected-areas/${area.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={area.imageUrl}
                    alt={area.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-base mb-1 line-clamp-1">{area.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-600 text-sm">
                    Protected Area of Nepal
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
