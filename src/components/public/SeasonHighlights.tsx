"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Carousel from "@/components/ui/InfiniteScrollCarousel";
import { Mountain } from "lucide-react";

interface Highlight {
  id: string;
  slug: string;
  title: string;
  coverImageUrl: string;
}

interface SeasonHighlightsProps {
  highlights?: Highlight[];
}

export default function SeasonHighlights({ highlights: propHighlights }: SeasonHighlightsProps = {}) {
  const highlights = propHighlights || [];

  const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1; // 1-12
    if (month >= 3 && month <= 5) return "Spring";
    if (month >= 6 && month <= 8) return "Summer";
    if (month >= 9 && month <= 11) return "Autumn";
    return "Winter";
  };

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-6 sm:mb-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-script font-bold text-gray-900 tracking-tight mb-2">
              {getCurrentSeason()} Highlights
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl">
              Discover the best destinations to visit this {getCurrentSeason().toLowerCase()}
            </p>
          </div>
          <Link 
            href="/destinations" 
            className="hidden md:inline-flex items-center gap-2 text-gray-900 hover:text-red-600 transition-colors font-medium"
          >
            View All Destinations
          </Link>
        </motion.div>

        {/* Carousel */}
        <Carousel showFadeGradients={false}>
          {highlights.map((highlight) => (
            <div
              key={highlight.id}
              className="group"
            >
              <Link href={`/destinations/${highlight.slug}`} className="block">
                <motion.div
                  className="relative overflow-hidden rounded-2xl shadow-xl bg-gray-100 cursor-pointer h-full border border-gray-200 hover:border-gray-300 hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[3/4] overflow-hidden">
                    {highlight.coverImageUrl ? (
                      <Image
                        src={highlight.coverImageUrl}
                        alt={highlight.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 85vw, (max-width: 768px) 45vw, (max-width: 1024px) 30vw, (max-width: 1280px) 25vw, 20vw"
                        priority
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                        <Mountain className="w-16 h-16 text-blue-300" />
                      </div>
                    )}
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
                    

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h3 className="text-base font-bold text-white leading-tight drop-shadow-lg mb-2 line-clamp-2">
                          {highlight.title}
                        </h3>
                        
                        {/* Explore button */}
                        <motion.div
                          initial={{ x: -10, opacity: 0 }}
                          whileHover={{ x: 0, opacity: 1 }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/25 backdrop-blur-md border border-white/40 text-white text-xs font-semibold rounded-full">
                            Explore
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
