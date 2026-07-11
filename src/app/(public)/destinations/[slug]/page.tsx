import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Calendar, Mountain, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import DestinationCard from "@/components/public/DestinationCard";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = await prisma.destination.findUnique({
    where: { slug },
  });
  
  if (!destination) {
    return {
      title: "Destination Not Found",
    };
  }

  return {
    title: destination.metaTitle || destination.title,
    description: destination.metaDescription || destination.shortDesc,
    openGraph: {
      images: [destination.coverImageUrl],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await prisma.destination.findUnique({
    where: { slug },
    include: {
      Destination_A: true,
      activities: {
        include: {
          tags: true
        }
      },
      tags: true,
      gallery: true,
    },
  });

  if (!destination) {
    notFound();
  }

  // Get nearby destinations
  const nearbyDestinations = destination.Destination_A;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-[400px] sm:h-[500px] md:h-[600px]">
        {destination.coverImageUrl && (
          <Image
            src={destination.coverImageUrl}
            alt={destination.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
              <span className="px-2.5 sm:px-3 py-1 bg-red-600 text-white text-xs sm:text-sm font-semibold rounded-full">
                {destination.region}
              </span>
              {destination.tags?.map((tag: any) => (
                <span
                  key={tag.id}
                  className="px-2.5 sm:px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs sm:text-sm rounded-full"
                >
                  {tag.name}
                </span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-3 sm:mb-4">
              {destination.title}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90">{destination.shortDesc}</p>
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
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Altitude</div>
                  <div className="font-semibold text-xs sm:text-sm">{destination.altitude}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Best Season</div>
                  <div className="font-semibold text-xs sm:text-sm">{destination.bestSeason?.split(',')[0]}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mountain className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500">Region</div>
                  <div className="font-semibold text-xs sm:text-sm">{destination.region}</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-sm sm:prose-lg max-w-none mb-8 sm:mb-12">
              {(() => {
                const content = destination.content;

                // Handle HTML format
                if (typeof content === 'object' && content !== null && 'html' in content) {
                  return (
                    <div 
                      className="text-gray-700 leading-relaxed text-sm sm:text-base"
                      dangerouslySetInnerHTML={{ __html: content.html as string }}
                    />
                  );
                }

                // Handle introduction format
                if (typeof content === 'object' && content !== null && 'introduction' in content) {
                  return (
                    <p className="mb-4 text-gray-700 leading-relaxed text-sm sm:text-base">
                      {content.introduction as string}
                    </p>
                  );
                }

                return null;
              })()}
            </div>

            {/* Gallery */}
            {destination.gallery && destination.gallery.length > 0 && (
              <div className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900 mb-4 sm:mb-6">Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                  {destination.gallery.filter((media: any) => media.url).map((media: any) => (
                    <div key={media.id} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={media.url}
                        alt={media.altText || `${destination.title} gallery`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4 sm:space-y-6">
            </div>
          </div>
        </div>

        {/* Nearby Destinations */}
        {nearbyDestinations.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">Nearby Destinations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyDestinations.map((destination: any) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
