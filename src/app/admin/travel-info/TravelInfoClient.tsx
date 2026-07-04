"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowLeft, Trash2, Pencil, Info } from "lucide-react";
import { toast } from "sonner";

const CATEGORIES = [
  { value: "getting-here", label: "Getting Here" },
  { value: "accommodation", label: "Accommodation" },
  { value: "transportation", label: "Transportation" },
  { value: "travel-essentials", label: "Travel Essentials" },
  { value: "travel-guides", label: "Travel Guides" },
];

interface TravelInfo {
  id: string;
  title: string;
  slug: string;
  category: string;
  subcategory: string;
  status: string;
  order: number;
}

export default function TravelInfoClient({ initialData }: { initialData: TravelInfo[] }) {
  const [items, setItems] = useState(initialData);
  const [deleteDialog, setDeleteDialog] = useState<{ show: boolean; id: string | null; name: string }>({
    show: false,
    id: null,
    name: "",
  });

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/travel-info/${id}/delete`, { method: "POST" });
      if (!res.ok) throw new Error();
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Article deleted");
    } catch {
      toast.error("Failed to delete");
    } finally {
      setDeleteDialog({ show: false, id: null, name: "" });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Admin</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Travel Information</h1>
          <p className="text-gray-600">Manage travel guides, accommodation info, and transportation details</p>
        </div>
        <Link
          href="/admin/travel-info/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Article</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="text-3xl font-bold text-gray-900">{items.length}</div>
          <div className="text-sm text-gray-600 mt-1">Total Articles</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="text-3xl font-bold text-gray-900">{items.filter((t) => t.status === "PUBLISHED").length}</div>
          <div className="text-sm text-gray-600 mt-1">Published</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="text-3xl font-bold text-gray-900">{items.filter((t) => t.status === "DRAFT").length}</div>
          <div className="text-sm text-gray-600 mt-1">Drafts</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <Info className="h-12 w-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-3">No articles yet</p>
            <Link
              href="/admin/travel-info/new"
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              <Plus className="h-4 w-4" />
              Add Article
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subcategory</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.map((info) => {
                  const cat = CATEGORIES.find((c) => c.value === info.category);
                  return (
                    <tr key={info.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{info.title}</div>
                        <div className="text-xs text-gray-500">/{info.slug}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {cat?.label ?? info.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{info.subcategory || "—"}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 px-2 py-1 text-xs font-semibold rounded-full ${
                          info.status === "PUBLISHED" ? "bg-green-100 text-green-800"
                          : info.status === "DRAFT" ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-700"
                        }`}>
                          {info.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{info.order}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/travel-info/${info.id}/edit`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-sm"
                          >
                            <Pencil className="h-4 w-4" />
                            Edit
                          </Link>
                          <button
                            onClick={() => setDeleteDialog({ show: true, id: info.id, name: info.title })}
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

      {/* Delete Confirmation Dialog */}
      {deleteDialog.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Article</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{deleteDialog.name}"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteDialog({ show: false, id: null, name: "" })}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteDialog.id && handleDelete(deleteDialog.id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
