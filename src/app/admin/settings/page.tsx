"use client";

import { useState, useEffect } from "react";
import { Save, Globe, Phone, Mail, MapPin, Palette, Image as ImageIcon, Layout, Search } from "lucide-react";
import ImageUpload from "@/components/admin/ImageUpload";
import { toast } from "sonner";

type TabType = "general" | "contact" | "seo" | "theme" | "hero" | "footer";

const TABS = [
  { id: "general" as TabType, label: "General", icon: Globe },
  { id: "contact" as TabType, label: "Contact", icon: Phone },
  { id: "seo" as TabType, label: "SEO", icon: Search },
  { id: "theme" as TabType, label: "Theme", icon: Palette },
  { id: "hero" as TabType, label: "Hero", icon: ImageIcon },
  { id: "footer" as TabType, label: "Footer", icon: Layout },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    // General
    siteName: "Visit Nepal",
    siteDescription: "",
    logoUrl: "",
    faviconUrl: "",
    
    // Contact
    phone: "",
    email: "",
    address: "",
    
    // Social
    facebook: "",
    twitter: "",
    instagram: "",
    youtube: "",
    
    // SEO
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    
    // Theme
    primaryColor: "#000000",
    secondaryColor: "#3B82F6",
    
    // Hero
    heroHeadline: "Discover",
    heroSubheadline: "Nepal",
    heroDescription: "",
    heroBackgroundImage: "",
    
    // Footer
    footerCopyright: "",
    
    // Navigation
    navigationLinks: [] as Array<{ label: string; url: string }>,
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s = data.settings ?? data;
        const social = (s.socialLinks as any) ?? {};
        setForm({
          siteName: s.siteName ?? "Visit Nepal",
          siteDescription: s.siteDescription ?? "",
          logoUrl: s.logoUrl ?? "",
          faviconUrl: s.faviconUrl ?? "",
          phone: s.phone ?? "",
          email: s.email ?? "",
          address: s.address ?? "",
          facebook: social.facebook ?? "",
          twitter: social.twitter ?? "",
          instagram: social.instagram ?? "",
          youtube: social.youtube ?? "",
          metaTitle: s.metaTitle ?? "",
          metaDescription: s.metaDescription ?? "",
          metaKeywords: s.metaKeywords ?? "",
          primaryColor: s.primaryColor ?? "#000000",
          secondaryColor: s.secondaryColor ?? "#3B82F6",
          heroHeadline: s.heroHeadline ?? "Discover",
          heroSubheadline: s.heroSubheadline ?? "Nepal",
          heroDescription: s.heroDescription ?? "",
          heroBackgroundImage: s.heroBackgroundImage ?? "",
          footerCopyright: s.footerCopyright ?? "",
          navigationLinks: s.navigationLinks ?? [],
        });
      })
      .catch(() => toast.error("Failed to load settings"))
      .finally(() => setLoading(false));
  }, []);

  const set = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteName: form.siteName,
          siteDescription: form.siteDescription,
          logoUrl: form.logoUrl,
          faviconUrl: form.faviconUrl,
          phone: form.phone,
          email: form.email,
          address: form.address,
          socialLinks: {
            facebook: form.facebook || null,
            twitter: form.twitter || null,
            instagram: form.instagram || null,
            youtube: form.youtube || null,
          },
          metaTitle: form.metaTitle,
          metaDescription: form.metaDescription,
          metaKeywords: form.metaKeywords,
          primaryColor: form.primaryColor,
          secondaryColor: form.secondaryColor,
          heroHeadline: form.heroHeadline,
          heroSubheadline: form.heroSubheadline,
          heroDescription: form.heroDescription,
          heroBackgroundImage: form.heroBackgroundImage,
          footerCopyright: form.footerCopyright,
          navigationLinks: form.navigationLinks,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Save failed");
      }
      toast.success("Settings saved");
    } catch (err: any) {
      toast.error(err.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 lg:p-8 flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage site configuration</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <div className="w-64 flex-shrink-0">
          <nav className="space-y-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-4xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {activeTab === "general" && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Site Name</label>
                    <input
                      type="text"
                      value={form.siteName}
                      onChange={set("siteName")}
                      placeholder="Visit Nepal"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Site Description</label>
                    <textarea
                      rows={3}
                      value={form.siteDescription}
                      onChange={set("siteDescription")}
                      placeholder="Discover the natural beauty, rich heritage, and lifetime experiences in Nepal."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Logo</label>
                    <ImageUpload
                      currentImage={form.logoUrl}
                      onUpload={(r) => setForm((p) => ({ ...p, logoUrl: r.secure_url }))}
                      onRemove={() => setForm((p) => ({ ...p, logoUrl: "" }))}
                      folder="visit-nepal/logo"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Favicon</label>
                    <ImageUpload
                      currentImage={form.faviconUrl}
                      onUpload={(r) => setForm((p) => ({ ...p, faviconUrl: r.secure_url }))}
                      onRemove={() => setForm((p) => ({ ...p, faviconUrl: "" }))}
                      folder="visit-nepal/favicon"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Contact Information</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder="+977 1-XXXXXXXXXX"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="info@visitnepal.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Address</label>
                    <textarea
                      rows={2}
                      value={form.address}
                      onChange={set("address")}
                      placeholder="Kathmandu, Nepal"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4">Social Media</h3>
                    {(["facebook", "twitter", "instagram", "youtube"] as const).map((key) => (
                      <div key={key} className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 capitalize">{key} URL</label>
                        <input
                          type="url"
                          value={(form as any)[key]}
                          onChange={set(key)}
                          placeholder={`https://${key}.com/visitnepal`}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "seo" && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">SEO Settings</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Meta Title</label>
                    <input
                      type="text"
                      value={form.metaTitle}
                      onChange={set("metaTitle")}
                      placeholder="Visit Nepal - Discover the Himalayas"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Meta Description</label>
                    <textarea
                      rows={3}
                      value={form.metaDescription}
                      onChange={set("metaDescription")}
                      placeholder="Discover the natural beauty, rich heritage, and lifetime experiences in Nepal."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Meta Keywords</label>
                    <input
                      type="text"
                      value={form.metaKeywords}
                      onChange={set("metaKeywords")}
                      placeholder="nepal, tourism, himalayas, trekking, adventure"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "theme" && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Theme Settings</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Primary Color</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={form.primaryColor}
                        onChange={set("primaryColor")}
                        className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={form.primaryColor}
                        onChange={set("primaryColor")}
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Secondary Color</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={form.secondaryColor}
                        onChange={set("secondaryColor")}
                        className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={form.secondaryColor}
                        onChange={set("secondaryColor")}
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "hero" && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Hero Section</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Headline</label>
                      <input
                        type="text"
                        value={form.heroHeadline}
                        onChange={set("heroHeadline")}
                        placeholder="Discover"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Subheadline</label>
                      <input
                        type="text"
                        value={form.heroSubheadline}
                        onChange={set("heroSubheadline")}
                        placeholder="Nepal"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      rows={2}
                      value={form.heroDescription}
                      onChange={set("heroDescription")}
                      placeholder="Natural beauty. Rich heritage. Lifetime experiences."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Background Image</label>
                    <ImageUpload
                      currentImage={form.heroBackgroundImage}
                      onUpload={(r) => setForm((p) => ({ ...p, heroBackgroundImage: r.secure_url }))}
                      onRemove={() => setForm((p) => ({ ...p, heroBackgroundImage: "" }))}
                      folder="visit-nepal/hero"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "footer" && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Footer Settings</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Copyright Text</label>
                    <input
                      type="text"
                      value={form.footerCopyright}
                      onChange={set("footerCopyright")}
                      placeholder="© 2026 Visit Nepal. All rights reserved."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : "Save Settings"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
