"use client";

import Link from "next/link";
import { Plus, Edit, Trash2, GripVertical } from "lucide-react";
import { useState, useEffect } from "react";

export default function NavigationPage() {
  const [deleteItem, setDeleteItem] = useState<{ id: string; label: string } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [navItems, setNavItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNavItems = async () => {
      try {
        const res = await fetch("/api/admin/navigation");
        if (res.ok) {
          const data = await res.json();
          setNavItems(data);
        }
      } catch (error) {
        console.error("Error fetching navigation items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNavItems();
  }, []);

  const topLevelItems = navItems.filter((item: any) => !item.parentId);

  const handleDelete = async () => {
    if (!deleteItem) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/navigation/${deleteItem.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setNavItems(navItems.filter((item: any) => item.id !== deleteItem.id));
        setDeleteItem(null);
      } else {
        alert("Failed to delete navigation item");
      }
    } catch (error) {
      console.error("Error deleting navigation item:", error);
      alert("Failed to delete navigation item");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Navigation Menu</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your site's navigation links</p>
        </div>
        <Link
          href="/admin/navigation/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Navigation Item
        </Link>
      </div>

      {/* Navigation Tree */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-sm font-semibold text-gray-900">Menu Structure</h2>
        </div>
        
        <div className="divide-y divide-gray-100">
          {loading ? (
            <div className="p-12 text-center">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-48 mx-auto mb-2" />
                <div className="h-4 bg-gray-200 rounded w-32 mx-auto" />
              </div>
            </div>
          ) : topLevelItems.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">No navigation items yet</p>
              <Link
                href="/admin/navigation/new"
                className="mt-2 inline-block text-blue-600 hover:underline text-sm"
              >
                Add your first navigation item →
              </Link>
            </div>
          ) : (
            topLevelItems.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <GripVertical className="w-5 h-5 text-gray-300 cursor-move" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{item.label}</span>
                      <span className="text-xs text-gray-400">{item.href}</span>
                    </div>
                    {item.children && item.children.length > 0 && (
                      <div className="mt-2 ml-6 space-y-1">
                        {item.children.map((child: any) => (
                          <div
                            key={child.id}
                            className="flex items-center gap-2 py-1 px-2 bg-gray-50 rounded text-sm"
                          >
                            <GripVertical className="w-4 h-4 text-gray-300 cursor-move" />
                            <span className="text-gray-700">{child.label}</span>
                            <span className="text-xs text-gray-400">{child.href}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/navigation/${item.id}/edit`}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => setDeleteItem({ id: item.id, label: item.label })}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Delete Modal */}
      {deleteItem && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-50 rounded-lg flex-shrink-0">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Delete Navigation Item
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Are you sure you want to delete <span className="font-medium">"{deleteItem.label}"</span>? This action cannot be undone.
                </p>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => setDeleteItem(null)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
