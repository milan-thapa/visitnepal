"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, ArrowLeft, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";

interface PilgrimageSite {
  id: string;
  name: string;
  slug: string;
  location: string;
  religion: string;
  imageUrl: string;
  order: number;
}

export default function PilgrimageSitesPage() {
  const [pilgrimageSites, setPilgrimageSites] = useState<PilgrimageSite[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialog, setDeleteDialog] = useState<{ show: boolean; id: string | null; name: string }>({
    show: false,
    id: null,
    name: "",
  });

  useEffect(() => {
    fetchPilgrimageSites();
  }, []);

  const fetchPilgrimageSites = async () => {
    try {
      const response = await fetch("/api/admin/pilgrimage-sites", { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        setPilgrimageSites(data);
      }
    } catch (error) {
      console.error("Error fetching pilgrimage sites:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/pilgrimage-sites/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("Pilgrimage site deleted successfully");
        fetchPilgrimageSites();
      } else {
        toast.error("Failed to delete pilgrimage site");
      }
    } catch (error) {
      console.error("Error deleting pilgrimage site:", error);
      toast.error("Failed to delete pilgrimage site");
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
          <h1 className="text-2xl font-bold text-gray-900">Pilgrimage Sites</h1>
          <p className="text-gray-600">Manage Nepal's sacred pilgrimage sites</p>
        </div>
        <Link
          href="/admin/pilgrimage-sites/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add Pilgrimage Site</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="text-3xl font-bold text-gray-900">{pilgrimageSites.length}</div>
          <div className="text-sm text-gray-600 mt-1">Total Pilgrimage Sites</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Religion</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {pilgrimageSites.map((site) => (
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
                  <div className="text-sm text-gray-500">{site.religion}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{site.order}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/pilgrimage-sites/${site.id}/edit`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-sm"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Link>
                    <button
                      onClick={() => setDeleteDialog({ show: true, id: site.id, name: site.name })}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pilgrimageSites.length === 0 && (
          <div className="text-center py-12 text-gray-500">No pilgrimage sites found</div>
        )}
      </div>

      {deleteDialog.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Pilgrimage Site</h3>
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
