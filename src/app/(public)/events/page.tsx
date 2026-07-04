import { Calendar, MapPin, Clock, Users, Globe, Camera, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import EventCard from "./EventCard";

export const revalidate = 3600 // Revalidate every hour


export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; event?: string }>;
}) {
  const params = await searchParams;
  
  const events = await prisma.event.findMany({
    where: {
      startDate: {
        gte: new Date(),
      },
      ...(params.category && { category: params.category }),
      ...(params.event && { title: params.event }),
    },
    orderBy: { startDate: "asc" },
  });

  const categories = [
    { id: "", name: "All Events", icon: Calendar },
    { id: "religious", name: "Religious Festivals", icon: Sparkles },
    { id: "cultural", name: "Cultural Festivals", icon: Camera },
    { id: "national", name: "National Celebrations", icon: Globe },
    { id: "seasonal", name: "Seasonal Events", icon: Calendar },
    { id: "traditional", name: "Traditional Ceremonies", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-orange-900 via-red-900 to-gray-900 text-white">
        <div className="absolute inset-0 opacity-30 bg-gradient-to-r from-orange-500/20 to-red-500/20" />
        <div className="relative container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Festivals & Events
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Discover Nepal's vibrant cultural celebrations and exciting events
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{events.length} Events</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                <span>Year-round Celebrations</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                <span>Cultural Experiences</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = params.category === category.id;
            return (
              <a
                key={category.id}
                href={`/events${category.id ? `?category=${category.id}` : ''}`}
                className={`group flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 border ${
                  isActive
                    ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-black hover:shadow-md"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-black transition-colors'}`} />
                <span className="font-medium text-sm">{category.name}</span>
              </a>
            );
          })}
          
          {params.category && (
            <a
              href="/events"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:border-red-300 hover:shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span className="font-medium text-sm">Clear Filter</span>
            </a>
          )}
        </div>
      </div>

      {/* Events Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {events.length} {events.length === 1 ? 'Upcoming Event' : 'Upcoming Events'}
            </h2>
            <p className="text-base text-gray-600">
              {params.category ? `Showing ${params.category}` : 'Mark your calendar'}
            </p>
          </div>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">No upcoming events</h3>
            <p className="text-gray-500 max-w-md mx-auto text-base">
              Check back later for new events and festivals
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
