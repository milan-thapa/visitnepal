import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, DollarSign, Mountain, Users, Calendar, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ActivityCard from "@/components/public/ActivityCard";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = await prisma.activity.findUnique({
    where: { slug },
  });
  
  if (!activity) {
    return {
      title: "Activity Not Found",
    };
  }

  const descriptionText = typeof activity.description === 'string' 
    ? activity.description.replace(/<[^>]*>/g, '').slice(0, 160)
    : typeof activity.description === 'object' && activity.description !== null && 'html' in activity.description
      ? (activity.description.html as string).replace(/<[^>]*>/g, '').slice(0, 160)
      : typeof activity.description === 'object' && activity.description !== null && 'introduction' in activity.description
        ? activity.description.introduction as string
        : "Experience this amazing activity in Nepal";

  return {
    title: `${activity.title} | Visit Nepal`,
    description: descriptionText,
    openGraph: {
      images: [activity.coverImageUrl],
    },
  };
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = await prisma.activity.findUnique({
    where: { slug },
  });

  if (!activity) {
    notFound();
  }

  // Get related activities
  const relatedActivities = await prisma.activity.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: activity.id },
    },
    take: 3,
  });

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "moderate":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-[400px] sm:h-[500px] md:h-[600px]">
        <Image
          src={activity.coverImageUrl}
          alt={activity.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="max-w-3xl">
            {activity.difficulty && (
              <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                <span className={`px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-full ${getDifficultyColor(activity.difficulty)}`}>
                  {activity.difficulty}
                </span>
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-3 sm:mb-4">
              {activity.title}
            </h1>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
          <Button variant="ghost" size="icon" className="bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white">
            <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8 p-4 sm:p-6 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Duration</div>
                  <div className="font-semibold text-xs sm:text-sm">{activity.durationDays} days</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Price</div>
                  <div className="font-semibold text-xs sm:text-sm">${activity.priceMin} - ${activity.priceMax}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mountain className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Difficulty</div>
                  <div className="font-semibold text-xs sm:text-sm">{activity.difficulty}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Group Size</div>
                  <div className="font-semibold text-xs sm:text-sm">2-12 people</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-sm sm:prose-lg max-w-none mb-8 sm:mb-12">
              {typeof activity.description === 'string' ? (
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: activity.description }}
                />
              ) : typeof activity.description === 'object' && activity.description !== null && 'html' in activity.description ? (
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: activity.description.html as string }}
                />
              ) : typeof activity.description === 'object' && activity.description !== null && 'introduction' in activity.description ? (
                <p className="mb-4 text-gray-700 leading-relaxed">
                  {activity.description.introduction as string}
                </p>
              ) : null}
              {typeof activity.description === 'object' && activity.description !== null && 'levels' in activity.description && (
                <div className="mt-6">
                  <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">Difficulty Levels</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    {(activity.description.levels as string[]).map((level, index) => (
                      <li key={index} className="text-gray-700">{level}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* Book Now CTA */}
              <div className="bg-navy-900 rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-2">Book This Activity</h3>
                <p className="text-sm text-gray-300 mb-4">
                  Starting from ${activity.priceMin} per person
                </p>
                <div className="space-y-3">
                  <Button className="w-full bg-red-600 hover:bg-red-700">
                    Book Now
                  </Button>
                  <Button variant="outline" className="w-full border-white text-white hover:bg-white/10">
                    Request Quote
                  </Button>
                </div>
              </div>

              {/* Best Time to Visit */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Best Time to Visit
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Spring (Mar-May)</span>
                    <span className="text-green-600 font-medium">Excellent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Autumn (Sep-Nov)</span>
                    <span className="text-green-600 font-medium">Excellent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Winter (Dec-Feb)</span>
                    <span className="text-yellow-600 font-medium">Good</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Summer (Jun-Aug)</span>
                    <span className="text-red-600 font-medium">Limited</span>
                  </div>
                </div>
              </div>

              {/* What to Bring */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-navy-900 mb-4">What to Bring</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    Comfortable hiking boots
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    Warm layers and waterproof jacket
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    Sun protection (hat, sunglasses, sunscreen)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    Water bottle and snacks
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    Camera for memories
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Activities */}
        {relatedActivities.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">Related Activities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
