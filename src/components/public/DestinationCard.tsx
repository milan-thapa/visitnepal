"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Mountain, Star } from "lucide-react";

interface DestinationCardProps {
  destination: {
    id: string;
    slug: string;
    title: string;
    subtitle?: string;
    shortDesc?: string;
    coverImageUrl: string;
    region?: string | null;
    altitude?: string | null;
    tags?: Array<{ name: string }>;
  };
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <div className="group">
      <Link href={`/destinations/${destination.slug}`} className="block">
        <motion.div
          className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl bg-gray-100 cursor-pointer h-full border border-gray-100 hover:border-gray-200 hover:shadow-2xl transition-all duration-300"
        >
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            {destination.coverImageUrl ? (
              <Image
                src={destination.coverImageUrl}
                alt={destination.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 85vw, (max-width: 768px) 45vw, (max-width: 1024px) 30vw, (max-width: 1280px) 25vw, 20vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <Mountain className="w-12 h-12 sm:w-16 sm:h-16 text-blue-300" />
              </div>
            )}
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
            
            
            {/* Region badge */}
            {destination.region && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20"
              >
                <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-white/25 backdrop-blur-md border border-white/40 text-white text-[10px] sm:text-xs font-semibold rounded-full shadow-lg">
                  <Mountain className="w-3 h-3.5 sm:w-3.5 sm:h-3.5" />
                  {destination.region}
                </span>
              </motion.div>
            )}

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-sm sm:text-base font-bold text-white leading-tight drop-shadow-lg mb-1.5 sm:mb-2 line-clamp-2">
                  {destination.title}
                </h3>
                
                {/* Quick info */}
                <div className="flex items-center justify-between">
                  {destination.altitude && (
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-gray-200">
                      <MapPin className="h-3 w-3.5 sm:h-3.5 sm:w-3.5" />
                      <span className="font-medium">{destination.altitude}</span>
                    </div>
                  )}
                  
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center border border-white/40 hover:bg-white/40 transition-colors">
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}
