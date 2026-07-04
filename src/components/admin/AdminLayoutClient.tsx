"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Search, Bell, LogOut, ChevronDown, Settings, User, Menu, X } from "lucide-react";
import { Toaster } from "sonner";
import Link from "next/link";
import Image from "next/image";

interface AdminLayoutClientProps {
  children: React.ReactNode;
  session: { user: { name?: string | null; email?: string | null; image?: string | null } };
  logoUrl?: string;
  siteName?: string;
}

export default function AdminLayoutClient({ children, session, logoUrl, siteName }: AdminLayoutClientProps) {
  const router = useRouter();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const userName = session?.user?.name ?? null;
  const userEmail = session?.user?.email ?? null;
  const userImage = session?.user?.image ?? null;
  const initials = userName?.[0]?.toUpperCase() ?? userEmail?.[0]?.toUpperCase() ?? "A";

  // Close menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    setShowProfileMenu(false);
    await signOut({ redirect: false });
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-50/50">
      <AdminSidebar session={session} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} logoUrl={logoUrl} siteName={siteName} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sticky top-0 z-40 flex-shrink-0">
          <div className="flex items-center justify-between gap-4">
            {/* Mobile hamburger */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation"
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Spacer for mobile hamburger */}
            <div className="w-10 lg:w-0 flex-shrink-0" />

            {/* Search */}
            <div className="flex-1 max-w-md hidden sm:block">
              <form action="/admin/search" method="GET">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    name="q"
                    type="search"
                    placeholder="Search content…"
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition-all placeholder:text-gray-400"
                  />
                </div>
              </form>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-1.5">
              {/* Notifications — static indicator */}
              <button
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-900"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
              </button>

              <div className="w-px h-5 bg-gray-200" />

              {/* Profile */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setShowProfileMenu((v) => !v)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-haspopup="true"
                  aria-expanded={showProfileMenu}
                >
                  {userImage ? (
                    <Image
                      src={userImage}
                      alt={userName || "Profile"}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                      {initials}
                    </div>
                  )}
                </button>

                {/* Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
                    <div className="px-3 py-2.5 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900 truncate">{userName ?? "Admin"}</p>
                      <p className="text-xs text-gray-500 truncate">{userEmail}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-semibold rounded-full uppercase tracking-wide">
                        Admin
                      </span>
                    </div>
                    <div className="py-1">
                      <Link
                        href="/admin/settings"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Settings className="h-4 w-4 text-gray-400" />
                        Settings
                      </Link>
                    </div>
                    <div className="border-t border-gray-100 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {/* Sonner toasts — single source of truth */}
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  );
}
