"use client";

import { useState, useEffect, useCallback } from "react";
import { Search as SearchIcon, X, MapPin, Activity, BookOpen, Calendar, Filter, ChevronDown, TrendingUp, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface SearchResult {
  id: string;
  slug: string;
  title: string;
  shortDesc?: string;
  excerpt?: string;
  description?: any;
  coverImageUrl?: string;
  coverImage?: string;
  region?: string;
  altitude?: string;
  category?: string;
  difficulty?: string;
  durationDays?: number;
  priceMin?: number;
  priceMax?: number;
  publishAt?: Date;
  startDate?: Date;
  endDate?: Date;
}

interface SearchResponse {
  destinations: SearchResult[];
  activities: SearchResult[];
  stories: SearchResult[];
  events: SearchResult[];
  total: number;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | "destinations" | "activities" | "stories" | "events">("all");
  const [showFilters, setShowFilters] = useState(false);

  // Debounced search
  const debouncedSearch = useCallback(
    debounce(async (searchQuery: string) => {
      if (searchQuery.length < 2) {
        setResults(null);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&type=all&limit=20`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  function debounce(func: Function, wait: number) {
    let timeout: NodeJS.Timeout;
    return function executedFunction(...args: any[]) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
  };

  const clearSearch = () => {
    setQuery("");
    setResults(null);
  };

  const getFilteredResults = () => {
    if (!results) return null;
    if (activeFilter === "all") return results;
    const filteredData = results[activeFilter as keyof Omit<SearchResponse, 'total'>] as SearchResult[];
    return {
      destinations: activeFilter === 'destinations' ? filteredData : [],
      activities: activeFilter === 'activities' ? filteredData : [],
      stories: activeFilter === 'stories' ? filteredData : [],
      events: activeFilter === 'events' ? filteredData : [],
      total: filteredData.length,
    } as SearchResponse;
  };

  const filteredResults = getFilteredResults();

  const popularSearches = [
    "Pokhara",
    "Everest Base Camp",
    "Trekking",
    "Kathmandu",
    "Chitwan National Park",
    "Annapurna",
    "Paragliding",
    "Bungee Jumping",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Search</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mb-6 sm:mb-8">
            Discover destinations, activities, stories, and events across Nepal
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl sm:max-w-3xl relative">
            <div className="relative">
              <SearchIcon className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 h-5 w-5 sm:h-6 sm:w-6 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, activities, stories..."
                className="w-full pl-12 sm:pl-14 pr-10 sm:pr-12 h-12 sm:h-14 md:h-16 rounded-2xl bg-white text-gray-900 placeholder:text-gray-500 text-sm sm:text-base md:text-lg border-0 focus:ring-2 focus:ring-gray-500 transition-all"
                autoFocus
              />
              {query && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {!query ? (
          <div className="max-w-4xl mx-auto">
            {/* Popular Searches */}
            <div className="mb-8 sm:mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
                Popular Searches
              </h2>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {popularSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => handleSearch(search)}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-xs sm:text-sm font-medium transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : loading ? (
          <div className="text-center py-12 sm:py-16">
            <div className="inline-block h-6 w-6 sm:h-8 sm:w-8 animate-spin rounded-full border-4 border-solid border-gray-200 border-t-gray-900" />
            <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base">Searching...</p>
          </div>
        ) : filteredResults && filteredResults.total > 0 ? (
          <div>
            {/* Filters */}
            <div className="flex items-center gap-2 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                <span className="text-xs sm:text-sm font-medium text-gray-700">Filter:</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {[
                  { id: "all", label: "All", icon: SearchIcon },
                  { id: "destinations", label: "Destinations", icon: MapPin },
                  { id: "activities", label: "Activities", icon: Activity },
                  { id: "stories", label: "Stories", icon: BookOpen },
                  { id: "events", label: "Events", icon: Calendar },
                ].map((filter) => {
                  const Icon = filter.icon;
                  const filterData = results?.[filter.id as keyof Omit<SearchResponse, 'total'>];
                  const count = Array.isArray(filterData) ? filterData.length : 0;
                  return (
                    <button
                      key={filter.id}
                      onClick={() => setActiveFilter(filter.id as any)}
                      className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        activeFilter === filter.id
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">{filter.label}</span>
                      <span className="text-[10px] sm:text-xs opacity-70">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6 sm:space-y-8">
              {/* Destinations */}
              {filteredResults.destinations.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
                    Destinations ({filteredResults.destinations.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {filteredResults.destinations.map((item) => (
                      <Link
                        key={item.id}
                        href={`/destinations/${item.slug}`}
                        className="group"
                      >
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                          {item.coverImageUrl && (
                            <div className="relative aspect-[16/10] overflow-hidden">
                              <Image
                                src={item.coverImageUrl}
                                alt={item.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}
                          <div className="p-3 sm:p-4">
                            <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{item.title}</h3>
                            {item.shortDesc && (
                              <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{item.shortDesc}</p>
                            )}
                            {item.region && (
                              <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                                <MapPin className="h-3 w-3" />
                                {item.region}
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Activities */}
              {filteredResults.activities.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                    <Activity className="h-5 w-5 sm:h-6 sm:w-6" />
                    Activities ({filteredResults.activities.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {filteredResults.activities.map((item) => (
                      <Link
                        key={item.id}
                        href={`/activities/${item.slug}`}
                        className="group"
                      >
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                          {item.coverImageUrl && (
                            <div className="relative aspect-[16/10] overflow-hidden">
                              <Image
                                src={item.coverImageUrl}
                                alt={item.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}
                          <div className="p-3 sm:p-4">
                            <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{item.title}</h3>
                            {item.difficulty && (
                              <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                                <Star className="h-3 w-3" />
                                {item.difficulty}
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Stories */}
              {filteredResults.stories.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
                    Stories ({filteredResults.stories.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {filteredResults.stories.map((item) => (
                      <Link
                        key={item.id}
                        href={`/stories/${item.slug}`}
                        className="group"
                      >
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                          {item.coverImage && (
                            <div className="relative aspect-[16/10] overflow-hidden">
                              <Image
                                src={item.coverImage}
                                alt={item.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}
                          <div className="p-3 sm:p-4">
                            <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{item.title}</h3>
                            {item.excerpt && (
                              <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{item.excerpt}</p>
                            )}
                            {item.category && (
                              <div className="mt-2 text-xs text-gray-500">{item.category}</div>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Events */}
              {filteredResults.events.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5 sm:h-6 sm:w-6" />
                    Events ({filteredResults.events.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {filteredResults.events.map((item) => (
                      <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-3 sm:p-4 hover:shadow-lg transition-shadow">
                        <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{item.title}</h3>
                        {item.description && (
                          <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{item.description}</p>
                        )}
                        {item.startDate && (
                          <div className="mt-2 text-xs text-gray-500">
                            {new Date(item.startDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16 max-w-md mx-auto">
            <SearchIcon className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-3 sm:mb-4" />
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-600 mb-2">
              No results found for "{query}"
            </h2>
            <p className="text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base">
              Try different keywords or browse our collections
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4">
              <Link
                href="/destinations"
                className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors text-sm sm:text-base"
              >
                Browse Destinations
              </Link>
              <Link
                href="/activities"
                className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm sm:text-base"
              >
                Browse Activities
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
