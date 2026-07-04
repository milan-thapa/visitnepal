"use client";

import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface EventCardProps {
  event: {
    id: string;
    title: string;
    description: string;
    category?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    coverImageUrl?: string | null;
  };
  index: number;
}

export default function EventCard({ event, index }: EventCardProps) {
  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/events/${event.id}`}>
        <div className="group bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
          {/* Event Image */}
          <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
            {event.coverImageUrl ? (
              <Image
                src={event.coverImageUrl}
                alt={event.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                <Calendar className="h-16 w-16 text-gray-300" />
              </div>
            )}

            {/* Category badge */}
            {event.category && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold rounded-full shadow-md capitalize">
                  {event.category}
                </span>
              </div>
            )}

            {/* Upcoming pill (only when no category badge) */}
            {!event.category && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white text-red-600 text-xs font-semibold rounded-full shadow-lg">
                  Upcoming
                </span>
              </div>
            )}
          </div>

          {/* Event Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
              {event.title}
            </h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar className="h-4 w-4 text-red-500 flex-shrink-0" />
                <span className="text-sm">
                  {startDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>

              {endDate.getTime() !== startDate.getTime() && (
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="h-4 w-4 text-red-500 flex-shrink-0" />
                  <span className="text-sm">
                    Until{" "}
                    {endDate.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>

            <p className="text-gray-500 text-sm line-clamp-2 mb-4">
              {event.description}
            </p>

            <span className="text-red-600 font-semibold text-sm group-hover:underline">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
