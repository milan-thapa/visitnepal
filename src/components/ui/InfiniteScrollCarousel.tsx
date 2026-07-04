"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CarouselProps {
  children: React.ReactNode[];
  className?: string;
  showArrows?: boolean;
  showFadeGradients?: boolean;
}

export default function Carousel({
  children,
  className = "",
  showArrows = true,
  showFadeGradients = true,
}: CarouselProps) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScroll();
      container.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      return () => {
        container.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, [checkScroll, children]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`relative group ${className}`}>
      <div
        ref={scrollContainerRef}
        className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {children.map((child, index) => (
          <div
            key={index}
            className="flex-shrink-0 scroll-snap-start w-[85vw] sm:w-[45vw] md:w-[40vw] lg:w-[calc(33.333%-12px)] xl:w-[calc(28%-12px)] 2xl:w-[calc(25%-12px)]"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      {showArrows && (
        <>
          <Button
            variant="outline"
            size="icon"
            className={`absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg hover:bg-white z-10 transition-all duration-300 ${
              !canScrollLeft ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={`absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg hover:bg-white z-10 transition-all duration-300 ${
              !canScrollRight ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            onClick={() => scroll("right")}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </>
      )}

      {/* Fade gradients on edges */}
      {showFadeGradients && (
        <>
          <div className={`absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-white to-transparent pointer-events-none transition-opacity duration-300 ${
            canScrollLeft ? "opacity-100" : "opacity-0"
          }`} />
          <div className={`absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-white to-transparent pointer-events-none transition-opacity duration-300 ${
            canScrollRight ? "opacity-100" : "opacity-0"
          }`} />
        </>
      )}
    </div>
  );
}
