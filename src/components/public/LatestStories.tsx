"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface Story {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  publishAt: Date | null;
}

interface LatestStoriesProps {
  stories?: Story[];
}

export default function LatestStories({ stories: propStories }: LatestStoriesProps = {}) {
  const stories = propStories || [];
  // Limit to 3 stories for 1 row on desktop (3 columns)
  const displayStories = stories.slice(0, 3);

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-white">
      <div className="container mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-6 sm:mb-8 md:mb-12"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-script font-bold text-gray-900 mb-1 sm:mb-2">
              Latest Stories
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
              Discover travel tales, cultural insights, and adventure stories from Nepal
            </p>
          </div>
          <Link 
            href="/stories" 
            className="hidden md:inline-flex items-center gap-2 text-gray-900 hover:text-red-600 transition-colors font-medium text-sm"
          >
            View All Stories
          </Link>
        </motion.div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {displayStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/stories/${story.slug}`} className="block group">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300 h-[400px] sm:h-[460px] flex flex-col"
                >
                  {/* Story Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-red-600 to-orange-900 flex-shrink-0">
                    {story.coverImage ? (
                      <Image
                        src={story.coverImage}
                        alt={story.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white/30">
                          <BookOpen className="w-12 h-12 sm:w-16 sm:h-16" />
                        </div>
                      </div>
                    )}
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
                      <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-white/25 backdrop-blur-md border border-white/40 text-white text-[10px] sm:text-xs font-semibold rounded-full shadow-lg">
                        {story.category}
                      </span>
                    </div>

                    {/* Read time badge */}
                    <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-white/25 backdrop-blur-md border border-white/40 text-white text-[10px] sm:text-xs font-medium rounded-full shadow-lg flex items-center gap-1.5">
                        <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                        {Math.ceil(story.excerpt.length / 200)} min read
                      </span>
                    </div>
                  </div>

                  {/* Story Content */}
                  <div className="p-4 sm:p-6 flex flex-col flex-1 min-h-0">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
                      {story.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 text-xs sm:text-sm line-clamp-3 mb-3 sm:mb-4 flex-1">
                      {story.excerpt}
                    </p>

                    {/* Story Meta */}
                    <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mt-auto flex-shrink-0 pt-3 sm:pt-4 border-t border-gray-100">
                      {story.publishAt && (
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span className="text-[10px] sm:text-xs">{new Date(story.publishAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}</span>
                        </div>
                      )}
                      <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        whileHover={{ x: 0, opacity: 1 }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                      >
                        <div className="flex items-center gap-1 text-red-600 font-medium text-xs sm:text-sm">
                          Read More
                          <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile View More Button */}
        <div className="mt-6 sm:mt-8 md:hidden text-center">
          <Link 
            href="/stories" 
            className="inline-flex items-center gap-2 text-gray-900 hover:text-red-600 transition-colors font-medium text-sm"
          >
            View All Stories
          </Link>
        </div>
      </div>
    </section>
  );
}
