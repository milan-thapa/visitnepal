"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, MapPin, Link as LinkIcon } from "lucide-react";
import { toast } from "sonner";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";

interface ProtectedAreaFormProps {
  protectedAreaId?: string;
}

export default function ProtectedAreaForm({ protectedAreaId }: ProtectedAreaFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    location: "",
    area: "",
    established: "",
    type: "",
    description: "",
    imageUrl: "",
    order: 0,
    visitingInfo: {},
  });

  const extractHtml = (content: any): string => {
    if (!content) return "";
    if (typeof content === "string") return content;
    if (typeof content === "object") {
      if (content.html) return content.html;
      if (content.text) return content.text;
      return JSON.stringify(content, null, 2);
    }
    return "";
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleNameChange = (value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      name: value, 
      slug: !slugManuallyEdited ? generateSlug(value) : prev.slug 
    }));
  };

  const handleSlugChange = (value: string) => {
    setSlugManuallyEdited(true);
    setFormData(prev => ({ 
      ...prev, 
      slug: value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") 
    }));
  };

  useEffect(() => {
    if (protectedAreaId) {
      fetchProtectedArea();
    }
  }, [protectedAreaId]);

  const fetchProtectedArea = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/protected-areas/${protectedAreaId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          name: data.name || "",
          slug: data.slug || "",
          location: data.location || "",
          area: data.area || "",
          established: data.established?.toString() || "",
          type: data.type || "",
          description: extractHtml(data.description),
          imageUrl: data.imageUrl || "",
          order: data.order || 0,
          visitingInfo: typeof data.visitingInfo === "object" ? data.visitingInfo : {},
        });
      } else {
        toast.error("Failed to load protected area");
      }
    } catch (error) {
      console.error("Error fetching protected area:", error);
      toast.error("Failed to load protected area");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = protectedAreaId ? `/api/admin/protected-areas/${protectedAreaId}` : "/api/admin/protected-areas";
      const method = protectedAreaId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          established: parseInt(formData.established) || 0,
        }),
      });

      if (response.ok) {
        toast.success(protectedAreaId ? "Protected area updated successfully" : "Protected area created successfully");
        router.push("/admin/protected-areas");
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to save protected area");
      }
    } catch (error) {
      console.error("Error saving protected area:", error);
      toast.error("Failed to save protected area");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <Link href="/admin/protected-areas" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Protected Areas</span>
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          {protectedAreaId ? "Edit Protected Area" : "Add New Protected Area"}
        </h1>
      </div>

      {loading && protectedAreaId ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gray-500" />
              Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Slug <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent font-mono text-sm"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Sagarmatha National Park"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. National Park"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Area</label>
                <input
                  type="text"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. 1,148 km²"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Established Year</label>
                <input
                  type="number"
                  value={formData.established}
                  onChange={(e) => setFormData({ ...formData, established: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. 1976"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Order</label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Cover Image</h2>
            <ImageUpload
              currentImage={formData.imageUrl}
              onUpload={(result) => setFormData({ ...formData, imageUrl: result.secure_url })}
              onRemove={() => setFormData({ ...formData, imageUrl: "" })}
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Content</h2>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <RichTextEditor
                  content={formData.description}
                  onChange={(content) => setFormData({ ...formData, description: content })}
                  placeholder="Enter a detailed description for this protected area..."
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Link
              href="/admin/protected-areas"
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{loading ? "Saving..." : "Save"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
