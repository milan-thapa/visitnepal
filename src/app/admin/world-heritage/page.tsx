"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, ArrowLeft, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";

interface WorldHeritage {
  id: string;
  name: string;
  slug: string;
  location: string;
  year: number;
  type: string;
  imageUrl: string;
  order: number;
}

export default function WorldHeritagePage() {
  const [worldHeritage, setWorldHeritage] = useState<WorldHeritage[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialog, setDeleteDialog] = useState<{ show: boolean; id: string | null; name: string }>({
    show: false,
    id: null,
    name: "",
  });

  useEffect(() => {
    fetchWorldHeritage();
  }, []);

  const fetchWorldHeritage = async () => {
    try {
      const response = await fetch("/api/admin/world-heritage", { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        setWorldHeritage(data);
      }
    } catch (error) {
      console.error("Error fetching world heritage sites:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/world-heritage/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("World heritage site deleted successfully");
        fetchWorldHeritage();
      } else {
        toast.error("Failed to delete world heritage site");
      }
    } catch (error) {
      console.error("Error deleting world heritage site:", error);
      toast.error("Failed to delete world heritage site");
    }
    setDeleteDialog({ show: false, id: null, name: "" });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Admin</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">World Heritage Sites</h1>
          <p className="text-gray-600">Manage Nepal's UNESCO World Heritage Sites</p>
        </div>
        <Link
          href="/admin/world-heritage/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add World Heritage Site</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="text-3xl font-bold text-gray-900">{worldHeritage.length}</div>
          <div className="text-sm text-gray-600 mt-1">Total World Heritage Sites</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {worldHeritage.map((site) => (
              <tr key={site.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  {site.imageUrl ? (
                    <img 
                      src={site.imageUrl} 
                      alt={site.name} 
                      className="h-12 w-12 object-cover rounded-lg"
                      key={`${site.id}-${site.imageUrl}`}
                    />
                  ) : (
                    <div className="h-12 w-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400 text-xs">No image</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{site.name}</div>
                  <div className="text-sm text-gray-500">{site.slug}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{site.location}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{site.year}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{site.type}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{site.order}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/world-heritage/${site.id}/edit`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-sm font-medium shadow-sm transition-colors"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Link>
                    <button
                      onClick={() => setDeleteDialog({ show: true, id: site.id, name: site.name })}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg text-sm font-medium shadow-sm transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        {worldHeritage.length === 0 && (
          <div className="text-center py-12 text-gray-500">No world heritage sites found</div>
        )}
      </div>

      {deleteDialog.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete World Heritage Site</h3>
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
