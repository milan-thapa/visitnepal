"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mountain } from "lucide-react";

interface Story {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  publishAt: Date | null;
}

interface GetInspiredProps {
  stories?: Story[];
}

export default function GetInspired({ stories }: GetInspiredProps = {}) {
  const inspirations = stories?.slice(0, 3).map((story) => ({
    id: story.id,
    title: story.title,
    description: story.excerpt,
    image: story.coverImage,
    slug: story.slug,
  })) || [];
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
            Get Inspired
          </h2>
          <div className="w-32 h-1 bg-yellow-500" />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {inspirations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/stories/${item.slug}`}
                className="group block"
              >
                <div className="relative aspect-video overflow-hidden rounded-lg mb-4 shadow-lg">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                      <Mountain className="w-16 h-16 text-blue-300" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 group-hover:from-black/80" />
                  
                  {/* Overlay content */}
                  <div className="absolute inset-0 flex items-end p-6">
                    <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex items-center gap-2 text-white">
                        <span className="text-sm font-medium">Read more</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2 group-hover:text-gray-700 transition-colors">
                  {item.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
