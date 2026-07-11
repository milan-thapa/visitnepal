"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, MapPin, Activity, Calendar, BookOpen, TrendingUp, Clock, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { debounce } from "@/lib/utils";

interface Suggestion {
  id: string;
  type: "destination" | "activity" | "story" | "event";
  title: string;
  slug: string;
  imageUrl?: string;
  region?: string;
  category?: string;
  difficulty?: string;
  startDate?: string;
}

interface SearchResponse {
  destinations: Suggestion[];
  activities: Suggestion[];
  stories: Suggestion[];
  events: Suggestion[];
}

export default function WorldClassSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const popularSearches = [
    "Pokhara",
    "Everest Base Camp",
    "Trekking",
    "Kathmandu",
    "Chitwan National Park",
    "Annapurna Circuit",
    "Paragliding",
    "Bungee Jumping",
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("recentSearches");
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  // Save recent searches to localStorage
  const saveRecentSearch = useCallback((searchTerm: string) => {
    const updated = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  }, [recentSearches]);

  // Debounced search API call
  const fetchSuggestions = useCallback(
    debounce(async (searchQuery: string) => {
      if (searchQuery.length < 2) {
        setSuggestions(null);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&type=all&limit=4`);
        const data = await response.json();
        setSuggestions(data);
      } catch (error) {
        console.error("Search error:", error);
        setSuggestions(null);
      } finally {
        setLoading(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    if (query.length >= 2) {
      fetchSuggestions(query);
    } else {
      setSuggestions(null);
    }
  }, [query, fetchSuggestions]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const allSuggestions = getAllSuggestions();
    
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < allSuggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && allSuggestions[selectedIndex]) {
        handleSuggestionClick(allSuggestions[selectedIndex]);
      } else if (query.trim()) {
        handleSearch(query);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setSelectedIndex(-1);
    }
  };

  const getAllSuggestions = () => {
    if (!suggestions) return [];
    return [
      ...suggestions.destinations,
      ...suggestions.activities,
      ...suggestions.stories,
      ...suggestions.events,
    ];
  };

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.trim()) {
      saveRecentSearch(searchTerm);
      router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
      setIsOpen(false);
      setQuery("");
    }
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    const routes = {
      destination: `/destinations/${suggestion.slug}`,
      activity: `/activities/${suggestion.slug}`,
      story: `/stories/${suggestion.slug}`,
      event: `/events/${suggestion.slug}`,
    };
    router.push(routes[suggestion.type]);
    setIsOpen(false);
    setQuery("");
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      destination: MapPin,
      activity: Activity,
      story: BookOpen,
      event: Calendar,
    };
    return icons[type as keyof typeof icons] || Search;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      destination: "text-red-600",
      activity: "text-blue-600",
      story: "text-purple-600",
      event: "text-green-600",
    };
    return colors[type as keyof typeof colors] || "text-gray-600";
  };

  const totalResults = suggestions 
    ? suggestions.destinations.length + 
      suggestions.activities.length + 
      suggestions.stories.length + 
      suggestions.events.length 
    : 0;

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <div className="relative flex items-center bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-1.5 border border-white/20">
        <Search className="absolute left-4 h-5 w-5 text-gray-400 z-10" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search destinations, activities, events..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          className="pl-12 pr-32 h-12 w-full rounded-xl border-0 bg-transparent text-gray-900 placeholder:text-gray-400 text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-transparent outline-none shadow-none"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute right-24 h-8 w-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => handleSearch(query)}
          className="absolute right-1.5 h-10 px-5 rounded-xl bg-black hover:bg-gray-800 text-white font-medium text-sm transition-all duration-300 shadow-md hover:shadow-lg border-0 flex items-center gap-2"
        >
          <span className="hidden sm:inline">Search</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 max-h-[500px] overflow-y-auto"
          >
            {/* Loading State */}
            {loading && (
              <div className="p-8 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
              </div>
            )}

            {/* No query - Show recent and popular */}
            {!query && !loading && (
              <div className="p-4">
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3 px-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recent Searches</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((search) => (
                        <button
                          key={search}
                          onClick={() => {
                            setQuery(search);
                            handleSearch(search);
                          }}
                          className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                        >
                          <Clock className="h-3 w-3 text-gray-400" />
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Popular Searches */}
                <div>
                  <div className="flex items-center gap-2 mb-3 px-2">
                    <TrendingUp className="h-4 w-4 text-gray-400" />
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Popular Searches</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((search) => (
                      <button
                        key={search}
                        onClick={() => {
                          setQuery(search);
                          handleSearch(search);
                        }}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* With query - Show suggestions */}
            {query && !loading && suggestions && totalResults > 0 && (
              <div className="p-2">
                {/* Destinations */}
                {suggestions.destinations.length > 0 && (
                  <div className="mb-2">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      Destinations
                    </div>
                    {suggestions.destinations.map((item, idx) => {
                      const globalIndex = idx;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSuggestionClick(item)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            selectedIndex === globalIndex ? "bg-gray-100" : "hover:bg-gray-50"
                          }`}
                        >
                          {item.imageUrl && (
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={item.imageUrl}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                            {item.region && (
                              <div className="text-xs text-gray-500 flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {item.region}
                              </div>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Activities */}
                {suggestions.activities.length > 0 && (
                  <div className="mb-2">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <Activity className="h-3 w-3" />
                      Activities
                    </div>
                    {suggestions.activities.map((item, idx) => {
                      const globalIndex = suggestions.destinations.length + idx;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSuggestionClick(item)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            selectedIndex === globalIndex ? "bg-gray-100" : "hover:bg-gray-50"
                          }`}
                        >
                          {item.imageUrl && (
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={item.imageUrl}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                            {item.difficulty && (
                              <div className="text-xs text-gray-500">{item.difficulty}</div>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Stories */}
                {suggestions.stories.length > 0 && (
                  <div className="mb-2">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <BookOpen className="h-3 w-3" />
                      Stories
                    </div>
                    {suggestions.stories.map((item, idx) => {
                      const globalIndex = suggestions.destinations.length + suggestions.activities.length + idx;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSuggestionClick(item)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            selectedIndex === globalIndex ? "bg-gray-100" : "hover:bg-gray-50"
                          }`}
                        >
                          {item.imageUrl && (
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={item.imageUrl}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                            {item.category && (
                              <div className="text-xs text-gray-500">{item.category}</div>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Events */}
                {suggestions.events.length > 0 && (
                  <div className="mb-2">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      Events
                    </div>
                    {suggestions.events.map((item, idx) => {
                      const globalIndex = suggestions.destinations.length + suggestions.activities.length + suggestions.stories.length + idx;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSuggestionClick(item)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            selectedIndex === globalIndex ? "bg-gray-100" : "hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                            {item.startDate && (
                              <div className="text-xs text-gray-500 flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(item.startDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* View All Results */}
                <button
                  onClick={() => handleSearch(query)}
                  className="w-full mt-2 px-3 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  View all results for "{query}"
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* No results */}
            {query && !loading && (!suggestions || totalResults === 0) && (
              <div className="p-8 text-center">
                <Search className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">No results found for "{query}"</p>
                <button
                  onClick={() => handleSearch(query)}
                  className="mt-3 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg text-sm font-medium transition-colors"
                >
                  Search anyway
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
