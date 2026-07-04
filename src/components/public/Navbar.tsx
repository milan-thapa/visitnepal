"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";
import { Menu, X, ChevronDown, Mountain, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface NavItem {
  id: string;
  label: string;
  href: string;
  order: number;
  parentId: string | null;
  children?: NavItem[];
}

interface ThingsToDoCategory {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  order: number;
  items: Array<{
    id: string;
    name: string;
    tag: string;
    order: number;
  }>;
}

interface NavbarProps {
  navItems: NavItem[];
  destinations?: Array<{
    id: string;
    slug: string;
    title: string;
    shortDesc: string;
    coverImageUrl: string;
    region?: string | null;
  }>;
  thingsToDoCategories?: ThingsToDoCategory[];
  logoUrl?: string;
  siteName?: string;
}

export default function Navbar({ navItems, destinations = [], thingsToDoCategories = [], logoUrl, siteName }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close mega menus on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Focus search input when modal opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const MEGA_MENU_LABELS = ["Places to go", "Things to do", "Festivals & Events", "Plan Your Trip"] as const;
  const MENU_KEY_MAP: Record<string, string> = {
    "Places to go": "places",
    "Things to do": "activities",
    "Festivals & Events": "events",
    "Plan Your Trip": "plan",
  };

  const hasMegaMenu = (label: string) => MEGA_MENU_LABELS.includes(label as any);

  const handleNavClick = (item: NavItem) => {
    if (!hasMegaMenu(item.label)) {
      router.push(item.href);
    }
  };

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  }, [searchQuery, router]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      {/* Skip to content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[999] focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:rounded-lg text-sm font-medium"
      >
        Skip to content
      </a>

      <div className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label={`${siteName || "Nepal"} — go to homepage`}>
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName || "Visit Nepal"}
              width={40}
              height={45}
              className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 45" className="h-8 sm:h-10 w-auto mr-1 transition-transform duration-300 group-hover:scale-105" aria-hidden="true">
              <path d="M4,35 L20,12 L32,27 L44,9 L54,35 Z" fill="#000000" />
              <path d="M20,12 L24,18 L16,18 Z" fill="#ffffff" />
              <path d="M44,9 L48,15 L40,15 Z" fill="#ffffff" />
              <path d="M34,35 L58,35 L54,32 L38,32 Z" fill="#333333" />
              <rect x="42" y="27" width="8" height="5" fill="#666666" />
              <path d="M38,27 L54,27 L50,23 L42,23 Z" fill="#000000" />
              <rect x="44" y="19" width="4" height="4" fill="#666666" />
              <path d="M41,19 L51,19 L48,15 L44,15 Z" fill="#000000" />
              <rect x="45" y="12" width="2" height="3" fill="#666666" />
              <path d="M43,12 L49,12 L46,9 L46,9 Z" fill="#000000" />
              <path d="M46,9 L46,6" stroke="#000000" strokeWidth="1" />
              <circle cx="46" cy="6" r="0.75" fill="#000000" />
            </svg>
          )}
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-bold text-black leading-none transition-colors group-hover:text-gray-800">{siteName || "Nepal"}</span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-gray-600 uppercase tracking-widest mt-0.5">
              Lifetime Experiences!
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          role="navigation"
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 relative flex-1 justify-center"
          ref={menuRef}
        >
          {navItems.map((item) => {
            const isMega = hasMegaMenu(item.label);
            const menuKey = MENU_KEY_MAP[item.label];
            const isOpen = activeMenu === menuKey;

            return (
              <div key={item.id} className="relative">
                <button
                  onClick={() => handleNavClick(item)}
                  onMouseEnter={() => isMega ? setActiveMenu(menuKey) : undefined}
                  onMouseLeave={() => isMega ? setActiveMenu(null) : undefined}
                  onFocus={() => isMega ? setActiveMenu(menuKey) : undefined}
                  aria-haspopup={isMega ? "true" : undefined}
                  aria-expanded={isMega ? isOpen : undefined}
                  className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-black transition-colors group py-2"
                >
                  {item.label}
                  {isMega && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            );
          })}

          {/* Mega Menu for Places to go */}
          <AnimatePresence>
            {activeMenu === "places" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                onMouseEnter={() => setActiveMenu("places")}
                onMouseLeave={() => setActiveMenu(null)}
                className="w-full max-w-screen bg-white shadow-2xl border-t border-gray-200 overflow-hidden z-[100] max-h-[50vh] overflow-y-auto overflow-x-hidden"
                style={{ position: 'fixed', top: '64px', left: 0, right: 0 }}
                role="region"
                aria-label="Places to go menu"
              >
                  <div className="container mx-auto px-8 py-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-3xl font-bold text-gray-900">Popular Destinations</h3>
                      </div>
                      <Link
                        href="/destinations"
                        className="text-gray-700 hover:text-black font-medium transition-colors"
                      >
                        View All Destinations
                      </Link>
                    </div>

                    {/* Destinations Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                      {destinations.slice(0, 6).map((dest) => (
                        <Link
                          key={dest.id}
                          href={`/destinations/${dest.slug}`}
                          className="group"
                        >
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-2 shadow-sm">
                            {dest.coverImageUrl ? (
                              <Image
                                src={dest.coverImageUrl}
                                alt={dest.title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                                <Mountain className="w-12 h-12 text-blue-300" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <div className="absolute bottom-2 left-2 right-2">
                              <h4 className="text-white font-bold text-sm line-clamp-1">{dest.title}</h4>
                              {dest.region && (
                                <div className="flex items-center gap-1 text-white/90 text-[10px] mt-0.5">
                                  <MapPin className="h-2.5 w-2.5" />
                                  <span>{dest.region}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* Quick Links */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <MapPin className="h-4 w-4" />
                          <Link href="/provinces" className="font-medium text-sm">Provinces</Link>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <Mountain className="h-4 w-4" />
                          <Link href="/world-heritage" className="font-medium text-sm">World Heritage (UNESCO)</Link>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <MapPin className="h-4 w-4" />
                          <Link href="/protected-areas" className="font-medium text-sm">Protected Area</Link>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <Mountain className="h-4 w-4" />
                          <Link href="/cities-towns" className="font-medium text-sm">Cities and Towns</Link>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <MapPin className="h-4 w-4" />
                          <Link href="/eight-thousanders" className="font-medium text-sm">Eight Thousanders</Link>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <Mountain className="h-4 w-4" />
                          <Link href="/pilgrimage-sites" className="font-medium text-sm">Pilgrimage Sites</Link>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 hover:text-black cursor-pointer transition-colors">
                          <MapPin className="h-4 w-4" />
                          <Link href="/mid-hills" className="font-medium text-sm">Mid Hills</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
            )}
          </AnimatePresence>

          {/* Mega Menu for Things to do */}
          <AnimatePresence>
            {activeMenu === "activities" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                onMouseEnter={() => setActiveMenu("activities")}
                onMouseLeave={() => setActiveMenu(null)}
                className="w-full max-w-screen bg-white shadow-2xl border-t border-gray-200 overflow-hidden z-[100] max-h-[50vh] overflow-y-auto overflow-x-hidden"
                style={{ position: 'fixed', top: '64px', left: 0, right: 0 }}
                role="region"
                aria-label="Things to do menu"
              >
                  <div className="container mx-auto px-8 py-6">
                    {/* Dynamic Categories */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                      {thingsToDoCategories.map((category) => (
                        <div key={category.id}>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            {category.name}
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            {category.imageUrl ? (
                              <Image
                                src={category.imageUrl}
                                alt={category.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 20vw, 20vw"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                                <Mountain className="w-12 h-12 text-blue-300" />
                              </div>
                            )}
                          </div>
                          <ul className="space-y-1.5">
                            {category.items.map((item) => (
                              <li key={item.id}>
                                <Link href={`/activities?tag=${encodeURIComponent(item.tag)}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item.name}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          {/* Mega Menu for Festivals & Events */}
          <AnimatePresence>
            {activeMenu === "events" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                onMouseEnter={() => setActiveMenu("events")}
                onMouseLeave={() => setActiveMenu(null)}
                className="w-full max-w-screen bg-white shadow-2xl border-t border-gray-200 overflow-hidden z-[100] max-h-[50vh] overflow-y-auto overflow-x-hidden"
                style={{ position: 'fixed', top: '64px', left: 0, right: 0 }}
                role="region"
                aria-label="Festivals and events menu"
              >
                  <div className="container mx-auto px-8 py-6">
                    {/* Quick Links */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        {/* Religious Festivals */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            Religious Festivals
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-orange-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Dashain', 'Tihar', 'Holi', 'Buddha Jayanti', 'Shivaratri', 'Janai Purnima', 'Indra Jatra'].map((item) => (
                              <li key={item}>
                                <Link href={`/events?event=${encodeURIComponent(item)}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Cultural Festivals */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Cultural Festivals
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-purple-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Gai Jatra', 'Teej', 'Chhath', 'Maghe Sankranti', 'Lhosar', 'Saraswati Puja', 'Krishna Janmashtami'].map((item) => (
                              <li key={item}>
                                <Link href={`/events?event=${encodeURIComponent(item)}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* National Celebrations */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            National Celebrations
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-red-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Nepal New Year', 'Democracy Day', 'Republic Day', 'Constitution Day', 'Independence Day', 'National Unity Day'].map((item) => (
                              <li key={item}>
                                <Link href={`/events?event=${encodeURIComponent(item)}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Seasonal Events */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Seasonal Events
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-green-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Spring Festival', 'Summer Carnival', 'Autumn Harvest', 'Winter Celebrations', 'Monsoon Festivals', 'Mountain Festivals'].map((item) => (
                              <li key={item}>
                                <Link href={`/events?event=${encodeURIComponent(item)}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Traditional Ceremonies */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            Traditional Ceremonies
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-yellow-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-yellow-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Wedding Ceremonies', 'Naming Ceremonies', 'Rice Feeding', 'Bratabadha', 'Gupha Basne', 'Sindur Jatra'].map((item) => (
                              <li key={item}>
                                <Link href={`/events?event=${encodeURIComponent(item)}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mega Menu for Plan Your Trip */}
          <AnimatePresence>
            {activeMenu === "plan" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                onMouseEnter={() => setActiveMenu("plan")}
                onMouseLeave={() => setActiveMenu(null)}
                className="w-full max-w-screen bg-white shadow-2xl border-t border-gray-200 overflow-hidden z-[100] max-h-[50vh] overflow-y-auto overflow-x-hidden"
                style={{ position: 'fixed', top: '64px', left: 0, right: 0 }}
                role="region"
                aria-label="Plan your trip menu"
              >
                  <div className="container mx-auto px-8 py-6">
                    {/* Quick Links */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        {/* Getting Here */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            Getting Here
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-blue-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['By Air', 'By Land', 'Visa Information', 'Customs Regulations', 'Airport Transfers', 'Domestic Flights', 'Border Crossings'].map((item) => {
                              const slug = item.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                              return (
                                <li key={item}>
                                  <Link href={`/travel-info/${slug}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Accommodation */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Accommodation
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-indigo-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Hotels', 'Resorts', 'Guest Houses', 'Homestays', 'Tea Houses', 'Camping Sites', 'Luxury Lodges'].map((item) => {
                              const slug = item.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                              return (
                                <li key={item}>
                                  <Link href={`/travel-info/${slug}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Transportation */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            Transportation
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-teal-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Public Buses', 'Private Vehicles', 'Motorcycles', 'Bicycles', 'Taxis', 'Rickshaws', 'Domestic Flights'].map((item) => {
                              const slug = item.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                              return (
                                <li key={item}>
                                  <Link href={`/travel-info/${slug}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Travel Essentials */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Travel Essentials
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-pink-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Travel Insurance', 'Health & Safety', 'Currency Exchange', 'SIM Cards', 'Packing Tips', 'Weather Info', 'Emergency Contacts'].map((item) => {
                              const slug = item.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                              return (
                                <li key={item}>
                                  <Link href={`/travel-info/${slug}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Travel Guides */}
                        <div>
                          <h4 className="font-bold text-base text-gray-900 mb-3 flex items-center gap-2">
                            <Mountain className="h-4 w-4" />
                            Travel Guides
                          </h4>
                          <div className="relative aspect-[2/1] rounded-lg overflow-hidden mb-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-cyan-100 flex items-center justify-center">
                              <Mountain className="w-12 h-12 text-cyan-300" />
                            </div>
                          </div>
                          <ul className="space-y-1.5">
                            {['Itinerary Planning', 'Tour Operators', 'Local Guides', 'Trekking Guides', 'Cultural Guides', 'Adventure Tours', 'Custom Tours'].map((item) => {
                              const slug = item.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                              return (
                                <li key={item}>
                                  <Link href={`/travel-info/${slug}`} className="text-xs text-gray-600 hover:text-black cursor-pointer transition-colors block py-0.5">{item}</Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                </motion.div>
              )}
            </AnimatePresence>
        </nav>

        {/* Right Side - Search and Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Search Button */}
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden lg:flex p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Open search"
          >
            <Search className="h-5 w-5 text-gray-600" aria-hidden="true" />
          </button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-gray-700 hover:text-black hover:bg-gray-100 transition-all duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </Button>
        </div>

        {/* Search Modal */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[200] flex items-start justify-center pt-16 sm:pt-20 md:pt-24"
              onClick={() => setSearchOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label="Search"
            >
              <motion.div
                initial={{ y: -20, scale: 0.95 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: -20, scale: 0.95 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 sm:mx-6 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <form onSubmit={handleSearch}>
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-3 sm:gap-4 mb-4">
                      <Search className="h-5 w-5 sm:h-6 sm:w-6 text-gray-400 flex-shrink-0" aria-hidden="true" />
                      <input
                        ref={searchInputRef}
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search destinations, activities, stories..."
                        className="flex-1 text-base sm:text-lg outline-none"
                        aria-label="Search query"
                      />
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Close search"
                      >
                        <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="submit"
                        className="px-4 sm:px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors text-sm sm:text-base"
                      >
                        Search
                      </button>
                      <Link
                        href="/search"
                        onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                        className="px-4 sm:px-6 py-2 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm sm:text-base text-center"
                      >
                        Advanced Search
                      </Link>
                    </div>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/50 z-[150] lg:hidden"
                aria-hidden="true"
              />

              {/* Mobile Menu */}
              <motion.div
                id="mobile-menu"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed top-0 right-0 h-screen w-full sm:w-80 bg-white z-[160] shadow-2xl lg:hidden overflow-y-auto"
              >
                <div className="p-4 sm:p-6">
                  {/* Close button */}
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="absolute top-3 sm:top-4 right-3 sm:right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>

                  {/* Mobile Navigation */}
                  <nav role="navigation" aria-label="Mobile navigation" className="mt-12 sm:mt-8 space-y-2 sm:space-y-4">
                    {navItems.map((item) => (
                      <div key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-3 sm:py-3 text-base sm:text-lg font-medium text-gray-900 hover:text-black border-b border-gray-100 active:bg-gray-50 transition-colors"
                        >
                          {item.label}
                        </Link>
                        {item.children && item.children.length > 0 && (
                          <div className="pl-3 sm:pl-4 mt-2 space-y-1 sm:space-y-2">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-2 sm:py-2 text-sm sm:text-sm text-gray-600 hover:text-black active:bg-gray-50 transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </nav>

                  {/* Mobile Search */}
                  <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100">
                    <button
                      onClick={() => {
                        setSearchOpen(true);
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-3 w-full p-3 sm:p-3 bg-gray-50 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors"
                      aria-label="Open search"
                    >
                      <Search className="h-5 w-5 text-gray-600" aria-hidden="true" />
                      <span className="text-gray-700 text-sm sm:text-base">Search...</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
