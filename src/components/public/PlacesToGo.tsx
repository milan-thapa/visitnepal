"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export interface PlacesToGoItem {
  id: string;
  name: string;
  imageUrl: string;
  linkUrl: string;
  order: number;
}

export interface PlacesToGoCategory {
  id: string;
  name: string;
  slug: string;
  order: number;
  items: PlacesToGoItem[];
}

interface Props {
  categories: PlacesToGoCategory[];
}

function PlaceCard({ place, index }: { place: PlacesToGoItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
    >
      <Link href={place.linkUrl} className="group block">
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
          <div className="relative aspect-[3/2] overflow-hidden">
            {place.imageUrl ? (
              <Image
                src={place.imageUrl}
                alt={place.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-xs">No image</span>
              </div>
            )}
          </div>
          <div className="px-3 py-2">
            <p className="text-xs sm:text-sm font-medium text-gray-900 leading-snug">
              {place.name}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function PlacesToGo({ categories }: Props) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");

  if (!categories.length) return null;

  const activeCategory = categories.find((c) => c.id === activeId) ?? categories[0];

  // Split tabs into two rows: first 4, then the rest
  const firstRow = categories.slice(0, 4);
  const secondRow = categories.slice(4);

  return (
    <section
      className="relative py-14 sm:py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #dde8e0 0%, #cdd8cd 40%, #d4dfd4 70%, #c8d4c8 100%)",
      }}
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-5xl sm:text-6xl font-script text-[#2d4a3e] mb-8 sm:mb-10"
        >
          Places to go
        </motion.h2>

        {/* Tabs */}
        <div className="mb-10 sm:mb-12 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {firstRow.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap border ${
                  activeId === cat.id
                    ? "bg-[#F5C800] text-gray-900 border-[#F5C800] shadow-sm"
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          {secondRow.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {secondRow.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap border ${
                    activeId === cat.id
                      ? "bg-[#F5C800] text-gray-900 border-[#F5C800] shadow-sm"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:bg-gray-50"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6"
          >
            {activeCategory.items.length === 0 ? (
              <p className="col-span-full text-center text-gray-500 py-12">
                No items in this category yet.
              </p>
            ) : (
              activeCategory.items.map((place, index) => (
                <PlaceCard key={place.id} place={place} index={index} />
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
