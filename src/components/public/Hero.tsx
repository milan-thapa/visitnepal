"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

interface SiteSettings {
  id: number;
  siteName: string;
  defaultMetaDesc?: string | null;
  socialLinks?: any;
  analyticsId?: string | null;
  maintenanceMode?: boolean;
  heroHeadline?: string | null;
  heroSubheadline?: string | null;
  heroBackgroundImage?: string | null;
  heroDescription?: string | null;
  footerLinks?: any;
  footerCopyright?: string | null;
}

interface HeroProps {
  siteSettings: SiteSettings | null;
}

export default function Hero({ siteSettings }: HeroProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const heroContent = {
    headline: siteSettings?.heroHeadline || "Discover",
    subheadline: siteSettings?.heroSubheadline || "Nepal",
    backgroundImage: siteSettings?.heroBackgroundImage || "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80",
    description: siteSettings?.heroDescription || "Natural beauty. Rich heritage.\nLifetime experiences.",
  };

  return (
    <section className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[70vh] min-h-[400px] sm:min-h-[500px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.backgroundImage}
          alt="Himalayan mountains and temple"
          fill
          priority
          className="object-cover scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 sm:px-6 h-full flex flex-col justify-center items-start text-left">
        <div className="max-w-2xl pl-0 md:pl-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-script text-white mb-2 tracking-tight font-light">
              {heroContent.headline}
            </h1>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-script text-white mb-4 sm:mb-6 tracking-tight leading-none">
              {heroContent.subheadline}
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-10 font-sans font-light leading-relaxed max-w-xl">
              {heroContent.description}
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            onSubmit={handleSearch}
            className="w-full max-w-lg"
          >
            <div className="relative flex items-center bg-white/95 backdrop-blur-sm rounded-full shadow-lg p-1.5 border border-white/20">
              <Search className="absolute left-4 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Where do you want to go?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-28 h-10 w-full rounded-full border-0 bg-transparent text-gray-900 placeholder:text-gray-400 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-transparent outline-none shadow-none md:text-sm"
              />
              <Button
                type="submit"
                className="absolute right-1.5 h-8 px-3 sm:px-4 rounded-full bg-black hover:bg-gray-800 text-white font-medium text-xs transition-all duration-300 shadow-md hover:shadow-lg border-0 flex items-center gap-1.5"
              >
                <span className="hidden sm:inline">Explore</span>
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </motion.form>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
