"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function DeleteNavigationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this navigation item?")) {
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/admin/navigation/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        router.push("/admin/navigation");
        router.refresh();
      } else {
        const error = await res.json();
        alert(error.error || "Failed to delete navigation item");
      }
    } catch (error) {
      console.error("Error deleting navigation item:", error);
      alert("Failed to delete navigation item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/navigation"
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Delete Navigation Item</h1>
          <p className="text-gray-500 text-sm mt-1">Remove this menu item from your site</p>
        </div>
      </div>

      {/* Confirmation */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 max-w-2xl">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-50 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Are you sure you want to delete this navigation item?
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              This action cannot be undone. The navigation item will be permanently removed from your site's menu.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                disabled={loading}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {loading ? "Deleting..." : "Delete Navigation Item"}
              </button>
              <Link
                href="/admin/navigation"
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium transition-colors"
              >
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
