import HeroWrapper from "@/components/public/HeroWrapper";
import DestinationCard from "@/components/public/DestinationCard";
import LatestStories from "@/components/public/LatestStories";
import SeasonHighlights from "@/components/public/SeasonHighlights";
import PlacesToGoWrapper from "@/components/public/PlacesToGoWrapper";
import EventsFestivals from "@/components/public/EventsFestivals";
import GetInspired from "@/components/public/GetInspired";
import Carousel from "@/components/ui/InfiniteScrollCarousel";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
    select: {
      siteName: true,
      metaTitle: true,
      metaDescription: true,
      heroBackgroundImage: true,
    },
  });

  const title = settings?.metaTitle ?? `${settings?.siteName ?? "Visit Nepal"} — Discover the Himalayas`;
  const description =
    settings?.metaDescription ??
    "Discover the natural beauty, rich heritage, and lifetime experiences of Nepal. Explore destinations, activities, festivals and plan your perfect trip.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: settings?.heroBackgroundImage ? [settings.heroBackgroundImage] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const revalidate = 0 // No caching - settings changes should show immediately


export default async function Home() {
  // Fetch published destinations from database
  const destinations = await prisma.destination.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    take: 8,
    include: {
      tags: true,
    },
  });

  // Fetch published stories from database
  const stories = await prisma.story.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishAt: "desc" },
    take: 8,
  });

  // Fetch events from database
  const events = await prisma.event.findMany({
    where: {
      startDate: {
        gte: new Date(),
      },
    },
    orderBy: { startDate: "asc" },
    take: 8,
  });

  // Fetch season highlights based on current season
  const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1; // 1-12
    if (month >= 3 && month <= 5) return "Spring";
    if (month >= 6 && month <= 8) return "Summer";
    if (month >= 9 && month <= 11) return "Autumn";
    return "Winter";
  };

  const currentSeason = getCurrentSeason();
  let seasonHighlights = await prisma.destination.findMany({
    where: { 
      status: "PUBLISHED",
      bestSeason: currentSeason,
    },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  // Fallback: if no seasonal highlights, show latest published destinations
  if (seasonHighlights.length === 0) {
    seasonHighlights = await prisma.destination.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
      take: 6,
    });
  }

  return (
    <div className="flex flex-col">
      <HeroWrapper />

      {/* Popular Destinations */}
      <section className="py-10 sm:py-12 md:py-16 bg-white">
        <div className="container mx-auto px-3 sm:px-4 md:px-6">
          <div className="flex items-end justify-between mb-4 sm:mb-6 md:mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-script font-bold text-gray-900 tracking-tight mb-1 sm:mb-2">
                Popular Destinations
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-2xl">
                Explore Nepal's most breathtaking locations and hidden gems
              </p>
            </div>
            <Link 
              href="/destinations" 
              className="hidden md:inline-flex items-center gap-2 text-gray-900 hover:text-red-600 transition-colors font-medium text-sm"
            >
              View All Destinations
            </Link>
          </div>

          <Carousel>
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </Carousel>
        </div>
      </section>

      {/* Latest Stories */}
      <LatestStories stories={stories} />

      {/* Season Highlights */}
      <SeasonHighlights highlights={seasonHighlights} />

      {/* Places to Go */}
      <PlacesToGoWrapper />

      {/* Events & Festivals */}
      <EventsFestivals events={events} />

      {/* Get Inspired */}
      <GetInspired stories={stories} />
    </div>
  );
}
