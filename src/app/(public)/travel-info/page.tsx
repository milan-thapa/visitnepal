import { Phone, Shield, AlertTriangle, Info, Globe, Plane, Hotel, Car, Compass, BookOpen, MapPin, Camera } from "lucide-react";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const revalidate = 3600 // Revalidate every hour


export default async function TravelInfoPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  
  const categories = [
    { id: 'getting-here', name: 'Getting Here', icon: Plane },
    { id: 'accommodation', name: 'Accommodation', icon: Hotel },
    { id: 'transportation', name: 'Transportation', icon: Car },
    { id: 'travel-essentials', name: 'Travel Essentials', icon: Compass },
    { id: 'travel-guides', name: 'Travel Guides', icon: BookOpen },
  ];

  const travelInfoItems = await prisma.travelInfo.findMany({
    where: {
      status: 'PUBLISHED',
      ...(params.category && { category: params.category }),
    },
    orderBy: [{ category: 'asc' }, { order: 'asc' }],
  });

  const groupedItems = travelInfoItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof travelInfoItems>);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-gray-900 text-white">
        <div className="absolute inset-0 opacity-30 bg-gradient-to-r from-blue-500/20 to-indigo-500/20" />
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Plan Your Trip
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Essential information for a safe and enjoyable trip to Nepal
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Plane className="h-5 w-5" />
                <span>{travelInfoItems.length} Topics</span>
              </div>
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5" />
                <span>5 Categories</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = params.category === category.id;
            return (
              <Link
                key={category.id}
                href={`/travel-info${category.id === params.category ? '' : `?category=${category.id}`}`}
                className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${
                  isActive
                    ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-black transition-colors'}`} />
                <span className="font-medium text-sm">{category.name}</span>
              </Link>
            );
          })}
          
          {params.category && (
            <Link
              href="/travel-info"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:border-red-300 hover:shadow-md"
            >
              <Compass className="w-4 h-4" />
              <span className="font-medium text-sm">Clear Filter</span>
            </Link>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {Object.entries(groupedItems).map(([category, items]) => {
          const categoryInfo = categories.find(c => c.id === category);
          const CategoryIcon = categoryInfo?.icon || Info;
          
          return (
            <section key={category} id={category} className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <CategoryIcon className="h-8 w-8 text-red-600" />
                {categoryInfo?.name || category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={`/travel-info/${item.slug}`}
                    className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-100 hover:border-gray-200"
                  >
                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-700 text-sm line-clamp-2">
                      {(item.content as any)?.introduction || 'Learn more about this topic.'}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
