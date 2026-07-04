"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  LayoutDashboard,
  MapPin,
  Activity,
  BookOpen,
  Calendar,
  Settings,
  FileText,
  Info,
  Image as ImageIcon,
  LayoutGrid,
  LogIn,
  LogOut,
  Search,
  Map,
} from "lucide-react";

const navGroups = [
  {
    label: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true as const },
    ],
  },
  {
    label: "Content Management",
    items: [
      { href: "/admin/places-to-go", label: "Places to Go", icon: LayoutGrid },
      { href: "/admin/destinations", label: "Destinations", icon: MapPin },
      { href: "/admin/activities", label: "Activities", icon: Activity },
      { href: "/admin/events", label: "Events", icon: Calendar },
      { href: "/admin/stories", label: "Stories", icon: BookOpen },
      { href: "/admin/travel-info", label: "Travel Info", icon: Info },
      { href: "/admin/pages", label: "Pages", icon: FileText },
    ],
  },
  {
    label: "Media",
    items: [
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/navigation", label: "Navigation", icon: Map },
      { href: "/admin/seo", label: "SEO Overview", icon: Search },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

interface AdminSidebarProps {
  session: { user?: { name?: string | null; email?: string | null } } | null;
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
  logoUrl?: string;
  siteName?: string;
}

export default function AdminSidebar({ session: _session, sidebarOpen, setSidebarOpen, logoUrl, siteName }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname, setSidebarOpen]);

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/login");
  };

  const isActive = (href: string, exact = false) => {
    if (exact) return pathname === href;
    // For /admin, only match exactly to avoid it being active on all /admin/* pages
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-gray-100 flex-shrink-0">
        <Link href="/admin" className="flex items-center gap-2 group">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName || "Nepal"}
              width={32}
              height={36}
              className="h-8 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 45" className="h-8 w-auto transition-transform duration-300 group-hover:scale-105">
              {/* Mountains (Black) */}
              <path d="M4,35 L20,12 L32,27 L44,9 L54,35 Z" fill="#000000" />
              {/* Snow Peaks */}
              <path d="M20,12 L24,18 L16,18 Z" fill="#ffffff" />
              <path d="M44,9 L48,15 L40,15 Z" fill="#ffffff" />
              
              {/* Temple base on the right overlaying mountain */}
              <path d="M34,35 L58,35 L54,32 L38,32 Z" fill="#333333" />
              
              {/* Tier 3 (Bottom) */}
              <rect x="42" y="27" width="8" height="5" fill="#666666" />
              <path d="M38,27 L54,27 L50,23 L42,23 Z" fill="#000000" />
              
              {/* Tier 2 (Middle) */}
              <rect x="44" y="19" width="4" height="4" fill="#666666" />
              <path d="M41,19 L51,19 L48,15 L44,15 Z" fill="#000000" />
              
              {/* Tier 1 (Top) */}
              <rect x="45" y="12" width="2" height="3" fill="#666666" />
              <path d="M43,12 L49,12 L46,9 L46,9 Z" fill="#000000" />
              
              {/* Gajur */}
              <path d="M46,9 L46,6" stroke="#000000" strokeWidth="1" />
              <circle cx="46" cy="6" r="0.75" fill="#000000" />
            </svg>
          )}
          <div className="flex flex-col">
            <p className="text-sm font-bold text-gray-900 leading-none">{siteName || "Nepal"}</p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium uppercase tracking-wider">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1 text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href, "exact" in item && item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <item.icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        active ? "text-blue-600" : "text-gray-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Auth link at bottom */}
      <div className="px-3 py-3 border-t border-gray-100">
        {_session ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-all duration-150 w-full"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span>Sign out</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all duration-150"
          >
            <LogIn className="w-4 h-4 flex-shrink-0 text-gray-400" />
            <span>Log in</span>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-gray-100 h-screen sticky top-0 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            exit={{ x: -240 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="lg:hidden fixed top-0 left-0 h-screen w-60 bg-white border-r border-gray-100 z-50 shadow-xl"
          >
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
