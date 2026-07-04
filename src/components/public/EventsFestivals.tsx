"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

interface Event {
  id: string;
  title: string;
  description: string;
  startDate: Date | string;
  endDate: Date | string;
  destinationId?: string | null;
  coverImageUrl?: string | null;
  location?: string;
}

interface EventsFestivalsProps {
  events?: Event[];
}

export default function EventsFestivals({ events: propEvents }: EventsFestivalsProps = {}) {
  const events = propEvents || [];

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
    }).toUpperCase();
  };
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-script text-gray-900 mb-2">
            Events & Festivals
          </h2>
          <div className="w-32 h-1 bg-yellow-500" />
        </motion.div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/events/${event.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4 shadow-md">
                  {event.coverImageUrl ? (
                    <img
                      src={event.coverImageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-red-600 to-orange-900 flex items-center justify-center">
                      <Calendar className="w-12 h-12 text-white/50" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 group-hover:from-black/80" />
                  
                  {/* Date Badge */}
                  <div className="absolute top-3 left-3">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="bg-white/20 backdrop-blur-md border border-white/30 text-black px-3 py-1 rounded-full shadow-lg"
                    >
                      <p className="text-xs font-semibold leading-tight">{formatDate(event.startDate)}</p>
                    </motion.div>
                  </div>
                </div>
                
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-red-600 transition-colors mb-1">
                  {event.title}
                </h3>
                {event.location && (
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin className="h-3 w-3" />
                    <span>{event.location}</span>
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
