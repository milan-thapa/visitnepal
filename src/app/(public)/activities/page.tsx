import ActivityCard from "@/components/public/ActivityCard";
import { prisma } from "@/lib/prisma";
import { Activity, Zap, Mountain, Globe, Camera } from "lucide-react";
import Image from "next/image";

export const revalidate = 3600 // Revalidate every hour


export default async function ActivitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ difficulty?: string; tag?: string }>;
}) {
  const params = await searchParams;
  
  const activities = await prisma.activity.findMany({
    where: {
      status: "PUBLISHED",
      ...(params.difficulty && { difficulty: params.difficulty }),
    },
    orderBy: { title: "asc" },
  });

  const difficulties = [
    { id: "", name: "All Levels", icon: Activity },
    { id: "Easy", name: "Easy", icon: Zap },
    { id: "Moderate", name: "Moderate", icon: Activity },
    { id: "Hard", name: "Hard", icon: Mountain },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/everest_mountains.png"
            alt="Activities in Nepal"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Things to do
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl">
              From adrenaline-pumping adventures to serene cultural experiences
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{activities.length} Activities</span>
              </div>
              <div className="flex items-center gap-2">
                <Mountain className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>5 Categories</span>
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
          {difficulties.map((difficulty) => {
            const Icon = difficulty.icon;
            const isActive = params.difficulty === difficulty.id;
            return (
              <a
                key={difficulty.id}
                href={`/activities${difficulty.id ? `?difficulty=${difficulty.id}` : ''}`}
                className={`group flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 border ${
                  isActive
                    ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-black transition-colors'}`} />
                <span className="font-medium text-xs sm:text-sm">{difficulty.name}</span>
              </a>
            );
          })}
          
          {params.difficulty && (
            <a
              href="/activities"
              className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:border-red-300 hover:shadow-md"
            >
              <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="font-medium text-xs sm:text-sm">Clear Filter</span>
            </a>
          )}
        </div>
      </div>

      {/* Activities Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
              {activities.length} {activities.length === 1 ? 'Activity' : 'Activities'}
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              {params.tag ? `Showing ${params.tag}` : 'Showing all activities'}
            </p>
          </div>
        </div>

        {activities.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {activities.map((activity) => (
              <div key={activity.id} className="group">
                <ActivityCard activity={activity} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full mb-4 sm:mb-6">
              <Activity className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">No activities found</h3>
            <p className="text-gray-500 max-w-md mx-auto text-sm sm:text-base">
              Try adjusting your filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
