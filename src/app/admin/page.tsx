import {
  MapPin, Activity, BookOpen, Calendar,
  ArrowUpRight, LayoutGrid, Globe,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const [
    destinationsCount,
    activitiesCount,
    storiesCount,
    eventsCount,
    publishedDestinations,
    publishedStories,
    draftDestinations,
    placesCategories,
    travelInfoCount,
  ] = await Promise.all([
    prisma.destination.count(),
    prisma.activity.count(),
    prisma.story.count(),
    prisma.event.count(),
    prisma.destination.count({ where: { status: "PUBLISHED" } }),
    prisma.story.count({ where: { status: "PUBLISHED" } }),
    prisma.destination.count({ where: { status: "DRAFT" } }),
    prisma.placesToGoCategory.count(),
    prisma.travelInfo.count(),
  ]);

  const recentDestinations = await prisma.destination.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, slug: true, status: true, createdAt: true },
  });

  const recentEvents = await prisma.event.findMany({
    take: 4,
    orderBy: { startDate: "asc" },
    where: { startDate: { gte: new Date() } },
    select: { id: true, title: true, startDate: true, category: true },
  });

  const statCards = [
    { label: "Destinations", value: destinationsCount, sub: `${publishedDestinations} published`, icon: MapPin, color: "bg-blue-50 text-blue-600", href: "/admin/destinations" },
    { label: "Activities", value: activitiesCount, sub: "all time", icon: Activity, color: "bg-purple-50 text-purple-600", href: "/admin/activities" },
    { label: "Stories", value: storiesCount, sub: `${publishedStories} published`, icon: BookOpen, color: "bg-indigo-50 text-indigo-600", href: "/admin/stories" },
    { label: "Events", value: eventsCount, sub: "total created", icon: Calendar, color: "bg-teal-50 text-teal-600", href: "/admin/events" },
    { label: "Travel Info", value: travelInfoCount, sub: "articles", icon: Globe, color: "bg-cyan-50 text-cyan-600", href: "/admin/travel-info" },
    { label: "Places Categories", value: placesCategories, sub: "homepage tabs", icon: LayoutGrid, color: "bg-green-50 text-green-600", href: "/admin/places-to-go" },
  ];

  const quickActions = [
    { label: "Add Destination", sub: "Create new", href: "/admin/destinations/new", icon: MapPin, color: "bg-blue-500 hover:bg-blue-600" },
    { label: "Add Activity", sub: "Create new", href: "/admin/activities/new", icon: Activity, color: "bg-purple-500 hover:bg-purple-600" },
    { label: "Write Story", sub: "New article", href: "/admin/stories/new", icon: BookOpen, color: "bg-indigo-500 hover:bg-indigo-600" },
    { label: "Add Event", sub: "New event", href: "/admin/events/new", icon: Calendar, color: "bg-teal-500 hover:bg-teal-600" },
    { label: "Manage Navigation", sub: "Menu items", href: "/admin/navigation", icon: Globe, color: "bg-cyan-500 hover:bg-cyan-600" },
  ];

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-0.5 text-xs sm:text-sm">Welcome back! Here's an overview of your site.</p>
        </div>
        {/* Alerts */}
        <div className="flex items-center gap-2 flex-wrap">
          {draftDestinations > 0 && (
            <Link href="/admin/destinations"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors">
              <MapPin className="w-3 h-3.5 sm:w-3.5" />
              {draftDestinations} draft{draftDestinations !== 1 ? "s" : ""}
            </Link>
          )}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
        {statCards.map(({ label, value, sub, icon: Icon, color, href }) => (
          <Link key={label} href={href}
            className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/60 shadow-sm hover:shadow-md transition-all group">
            <div className={`w-10 h-10 rounded-xl ${color.split(" ")[0]} flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color.split(" ")[1]}`} />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{value}</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{label}</p>
            <p className="text-xs text-gray-400">{sub}</p>
          </Link>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">

        {/* Recent Destinations */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden">
          <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-semibold text-gray-900">Recent Destinations</h2>
            <Link href="/admin/destinations" className="text-xs text-blue-600 hover:text-blue-700 font-medium">View all →</Link>
          </div>
          <div className="p-3 sm:p-4">
            {recentDestinations.length === 0 ? (
              <div className="text-center py-6 sm:py-8">
                <MapPin className="w-8 h-8 sm:w-10 sm:h-10 text-gray-200 mx-auto mb-2" />
                <p className="text-xs sm:text-sm text-gray-500">No destinations yet</p>
                <Link href="/admin/destinations/new" className="mt-2 inline-block text-xs text-blue-600 hover:underline">Add your first →</Link>
              </div>
            ) : (
              <div className="space-y-2">
                {recentDestinations.map((dest) => (
                  <div key={dest.id}
                    className="flex items-center justify-between px-2 sm:px-3 py-2 sm:py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">{dest.title}</p>
                        <p className="text-[10px] sm:text-xs text-gray-400">{new Date(dest.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium flex-shrink-0 ml-1 sm:ml-2 ${
                      dest.status === "PUBLISHED" ? "bg-green-100 text-green-700"
                      : dest.status === "DRAFT" ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                    }`}>{dest.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden">
          <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-gray-100">
            <h2 className="text-xs sm:text-sm font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">
            {quickActions.map(({ label, sub, href, icon: Icon, color }) => (
              <Link key={label} href={href}
                className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg ${color} flex items-center justify-center transition-colors flex-shrink-0`}>
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">{label}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400">{sub}</p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden">
        <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-900">Upcoming Events</h2>
          <Link href="/admin/events" className="text-xs text-blue-600 hover:text-blue-700 font-medium">View all →</Link>
        </div>
        <div className="p-3 sm:p-4">
          {recentEvents.length === 0 ? (
            <div className="text-center py-4 sm:py-6">
              <Calendar className="w-8 h-8 sm:w-10 sm:h-10 text-gray-200 mx-auto mb-2" />
              <p className="text-xs sm:text-sm text-gray-500">No upcoming events</p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentEvents.map((ev) => (
                <div key={ev.id} className="flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-2 sm:py-2.5 rounded-xl bg-gray-50">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">{ev.title}</p>
                    <p className="text-[10px] sm:text-xs text-gray-400">
                      {new Date(ev.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      {ev.category && ` · ${ev.category}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
