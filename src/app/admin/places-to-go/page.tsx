"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, LayoutGrid, ArrowRight, MapPin, BookOpen, Activity, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";
import { toast } from "sonner";

interface Category {
  id: string;
  name: string;
  slug: string;
  contentType: string;
  order: number;
  items: any[];
}

// Content type configuration
const CONTENT_TYPES: Record<string, { label: string; icon: any; color: string; path: string | null }> = {
  generic: { label: "Generic", icon: LayoutGrid, color: "bg-gray-100 text-gray-700", path: null },
  provinces: { label: "Provinces", icon: MapPin, color: "bg-blue-100 text-blue-700", path: "provinces" },
  "protected-areas": { label: "Protected Areas", icon: Activity, color: "bg-green-100 text-green-700", path: "protected-areas" },
  "cities-towns": { label: "Cities & Towns", icon: MapPin, color: "bg-purple-100 text-purple-700", path: "cities-towns" },
  "eight-thousanders": { label: "Eight-Thousanders", icon: Activity, color: "bg-orange-100 text-orange-700", path: "eight-thousanders" },
  "pilgrimage-sites": { label: "Pilgrimage Sites", icon: BookOpen, color: "bg-yellow-100 text-yellow-700", path: "pilgrimage-sites" },
  "mid-hills": { label: "Mid-Hill Regions", icon: MapPin, color: "bg-teal-100 text-teal-700", path: "mid-hills" },
  "world-heritage": { label: "World Heritage", icon: ImageIcon, color: "bg-pink-100 text-pink-700", path: "world-heritage" },
};

export default function PlacesToGoAdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/places-to-go", { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/places-to-go/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Delete failed");
      }
      toast.success(`"${deleteTarget.name}" deleted`);
      fetchCategories();
    } catch (err: any) {
      toast.error(err.message || "Delete failed");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-100 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Places to Go</h1>
          <p className="text-gray-500 text-sm mt-1">Manage homepage categories and their items</p>
        </div>
        <Link href="/admin/places-to-go/new">
          <Button className="bg-black hover:bg-gray-800 text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
          { label: "Categories", value: categories.length, icon: LayoutGrid, c: "bg-blue-50 text-blue-600" },
          { label: "Total Items", value: categories.reduce((sum, cat) => sum + cat.items.length, 0), icon: LayoutGrid, c: "bg-green-50 text-green-600" },
        ].map(({ label, value, icon: Icon, c }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${c.split(" ")[0]}`}>
                <Icon className={`h-4 w-4 ${c.split(" ")[1]}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Access to Content Types */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Access to Content Types</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(CONTENT_TYPES).map(([key, type]) => {
            const Icon = type.icon;
            const adminPath = type.path ? `/admin/${type.path}` : `/admin/places-to-go/new?contentType=${key}`;
            return (
              <Link
                key={key}
                href={adminPath}
                className={`p-4 rounded-xl border-2 text-center transition-all hover:shadow-md ${
                  key === "generic"
                    ? "border-gray-200 hover:border-gray-300 bg-gray-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <Icon className={`h-6 w-6 mx-auto mb-2 ${type.color.split(" ")[1]}`} />
                <div className="font-medium text-sm text-gray-900">{type.label}</div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {categories.length === 0 ? (
          <div className="p-14 text-center">
            <LayoutGrid className="h-12 w-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-3">No categories yet</p>
            <Link href="/admin/places-to-go/new">
              <Button variant="outline"><Plus className="h-4 w-4 mr-2" />Add Category</Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100 bg-gray-50/60">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Content Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categories.map((category) => {
                  const contentType = CONTENT_TYPES[category.contentType] || CONTENT_TYPES.generic;
                  const Icon = contentType.icon;
                  return (
                    <tr key={category.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-4 py-3.5 font-medium text-gray-900">{category.name}</td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${contentType.color}`}>
                          <Icon className="h-3 w-3" />
                          {contentType.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500 text-xs">/{category.slug}</td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {category.items.length} item{category.items.length !== 1 ? "s" : ""}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500 text-xs">{category.order}</td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/places-to-go/${category.id}/edit`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-sm"
                          >
                            <Pencil className="h-4 w-4" />
                            Edit
                          </Link>
                          <button
                            onClick={() => setDeleteTarget(category)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmationDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Category"
        message={`Delete "${deleteTarget?.name}"? All items inside will also be deleted. This cannot be undone.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}
