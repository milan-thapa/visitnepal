"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, DollarSign, Mountain, ArrowRight } from "lucide-react";
import DraggableCardWrapper from "@/components/ui/DraggableCardWrapper";

interface ActivityCardProps {
  activity: {
    id: string;
    slug: string;
    title: string;
    description: any;
    difficulty?: string | null;
    durationDays?: number | null;
    priceMin?: number | null;
    priceMax?: number | null;
    coverImageUrl: string;
  };
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-green-500/80 backdrop-blur-md border border-green-400 text-white";
      case "moderate":
        return "bg-yellow-500/80 backdrop-blur-md border border-yellow-400 text-white";
      case "hard":
        return "bg-red-500/80 backdrop-blur-md border border-red-400 text-white";
      default:
        return "bg-white/25 backdrop-blur-md border border-white/40 text-white";
    }
  };

  return (
    <DraggableCardWrapper id={activity.id}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="group"
      >
        <Link href={`/activities/${activity.slug}`} className="block">
          <motion.div
            whileHover={{ scale: 1.03, y: -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl bg-gray-100 cursor-pointer h-full border border-gray-100 hover:border-gray-200 hover:shadow-2xl"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={activity.coverImageUrl}
                alt={activity.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 85vw, (max-width: 768px) 45vw, (max-width: 1024px) 30vw, (max-width: 1280px) 25vw, 20vw"
                priority
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/95" />
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/15 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Difficulty badge */}
              {activity.difficulty && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20"
                >
                  <span className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-full shadow-lg ${getDifficultyColor(activity.difficulty)}`}>
                    <Mountain className="w-3 h-3.5 sm:w-3.5 sm:h-3.5" />
                    {activity.difficulty}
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
                    {activity.title}
                  </h3>
                  
                  {/* Quick info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-gray-200">
                      {activity.durationDays && (
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          <Clock className="h-3 w-3.5 sm:h-3.5 sm:w-3.5" />
                          <span className="font-medium">{activity.durationDays}d</span>
                        </div>
                      )}
                      {activity.priceMin && activity.priceMax && (
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          <DollarSign className="h-3 w-3.5 sm:h-3.5 sm:w-3.5" />
                          <span className="font-medium">${activity.priceMin}-${activity.priceMax}</span>
                        </div>
                      )}
                    </div>
                    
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
      </motion.div>
    </DraggableCardWrapper>
  );
}
