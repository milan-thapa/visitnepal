import { prisma } from "@/lib/prisma";
import { BookOpen, Calendar, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

export const revalidate = 3600 // Revalidate every hour


function StoriesSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="bg-gray-100 rounded-xl h-56 sm:h-64 animate-pulse" />
      ))}
    </div>
  );
}

export default async function StoriesPage() {
  const stories = await prisma.story.findMany({
    where: {
      status: "PUBLISHED",
    },
    orderBy: { publishAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[65vh] lg:h-[70vh]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80"
            alt="Nepal Stories"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Hero Content - Centered at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 pb-12 sm:pb-16 md:pb-20">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-script font-bold text-white mb-3 sm:mb-4">
              Latest Stories
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Discover travel tales, cultural insights, and adventure stories from Nepal
            </p>
          </div>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {stories.length} {stories.length === 1 ? 'Story' : 'Stories'}
            </h2>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
              Showing all stories
            </p>
          </div>
        </div>

        <Suspense fallback={<StoriesSkeleton />}>
          {stories.length === 0 ? (
            <div className="text-center py-12 sm:py-16">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-full mb-3 sm:mb-4">
                <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-gray-400" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">No stories found</h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm sm:text-base">
                Check back later for new stories and articles
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {stories.map((story) => (
                <div key={story.id}>
                  <Link href={`/stories/${story.slug}`}>
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                      {/* Story Image */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-purple-600 to-blue-900">
                        {story.coverImage ? (
                          <Image
                            src={story.coverImage}
                            alt={story.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <BookOpen className="h-12 w-12 sm:h-16 sm:w-16 text-white/30" />
                          </div>
                        )}
                        <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                          <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white text-purple-600 text-[9px] sm:text-[10px] font-semibold rounded-full shadow-md">
                            {story.category}
                          </span>
                        </div>
                      </div>

                      {/* Story Content */}
                      <div className="p-3 sm:p-4 flex-1 flex flex-col">
                        <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-2 line-clamp-2 hover:text-purple-600 transition-colors">
                          {story.title}
                        </h3>
                        
                        <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 mb-2 sm:mb-3 flex-1">
                          {story.excerpt}
                        </p>

                        {/* Story Meta */}
                        <div className="flex items-center justify-end text-xs text-gray-500 pt-1 sm:pt-2">
                          {story.publishAt && (
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span className="text-[10px] sm:text-xs">{new Date(story.publishAt).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric',
                                year: 'numeric'
                              })}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
