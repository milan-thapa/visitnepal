import Image from "next/image";
import Link from "next/link";
import { MapPin, Mountain, Calendar, Building2, Layers } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600 // Revalidate every hour


export default async function WorldHeritagePage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  
  const sites = await prisma.worldHeritageSite.findMany({
    orderBy: { order: "asc" },
  });

  const filteredSites = type 
    ? sites.filter(site => site.type.toLowerCase() === type)
    : sites;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-amber-900 via-orange-900 to-gray-900 text-white">
        <div className="absolute inset-0 opacity-30 bg-gradient-to-r from-amber-500/20 to-orange-500/20" />
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              UNESCO World Heritage Sites
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Explore Nepal's 10 UNESCO World Heritage Sites, showcasing the country's rich cultural heritage and natural wonders
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                <span>{filteredSites.length} Sites</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>UNESCO Designated</span>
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
            href="/world-heritage"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${!type ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <Building2 className={`w-4 h-4 ${!type ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">All Sites</span>
          </a>
          <a
            href="/world-heritage?type=cultural"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'cultural' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <Mountain className={`w-4 h-4 ${type === 'cultural' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">Cultural</span>
          </a>
          <a
            href="/world-heritage?type=natural"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'natural' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <MapPin className={`w-4 h-4 ${type === 'natural' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">Natural</span>
          </a>
          <a
            href="/world-heritage?type=mixed"
            className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${type === 'mixed' ? 'bg-gray-900 text-white border-gray-900 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md'}`}
          >
            <Layers className={`w-4 h-4 ${type === 'mixed' ? 'text-white' : 'text-gray-500 group-hover:text-black'} transition-colors`} />
            <span className="font-medium text-sm">Mixed</span>
          </a>
        </div>
      </div>

      {/* Sites Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {filteredSites.length} World Heritage Sites
            </h2>
            <p className="text-base text-gray-600">
              UNESCO designated sites across Nepal
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSites.map((site) => (
            <Link
              key={site.id}
              href={`/world-heritage/${site.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={site.imageUrl}
                    alt={site.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-base mb-1 line-clamp-1">{site.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-600 text-sm mb-3">
                    UNESCO World Heritage Site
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
