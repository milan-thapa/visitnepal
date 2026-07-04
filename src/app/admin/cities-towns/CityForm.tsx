"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Plus, X, MapPin } from "lucide-react";
import { toast } from "sonner";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";

interface CityFormProps {
  cityId?: string;
}

export default function CityForm({ cityId }: CityFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    province: "",
    population: "",
    type: "",
    description: "",
    imageUrl: "",
    order: 0,
    bestTime: "",
    transportation: "",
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
    if (cityId) {
      fetchCity();
    }
  }, [cityId]);

  const fetchCity = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/cities-towns/${cityId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          name: data.name || "",
          slug: data.slug || "",
          province: data.province || "",
          population: data.population || "",
          type: data.type || "",
          description: extractHtml(data.description),
          imageUrl: data.imageUrl || "",
          order: data.order || 0,
          bestTime: data.bestTime || "",
          transportation: data.transportation || "",
        });
      } else {
        toast.error("Failed to load city");
      }
    } catch (error) {
      console.error("Error fetching city:", error);
      toast.error("Failed to load city");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = cityId ? `/api/admin/cities-towns/${cityId}` : "/api/admin/cities-towns";
      const method = cityId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success(cityId ? "City updated successfully" : "City created successfully");
        router.push("/admin/cities-towns");
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to save city");
      }
    } catch (error) {
      console.error("Error saving city:", error);
      toast.error("Failed to save city");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <Link href="/admin/cities-towns" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Cities & Towns</span>
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          {cityId ? "Edit City" : "Add New City"}
        </h1>
      </div>

      {loading && cityId ? (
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
                <label className="block text-sm font-medium text-gray-700">Province</label>
                <input
                  type="text"
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Bagmati Province"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Metropolitan City, Sub-metropolitan City"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Population</label>
                <input
                  type="text"
                  value={formData.population}
                  onChange={(e) => setFormData({ ...formData, population: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. 1.5 million"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Best Time to Visit</label>
                <input
                  type="text"
                  value={formData.bestTime}
                  onChange={(e) => setFormData({ ...formData, bestTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Spring and Autumn"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Transportation</label>
                <input
                  type="text"
                  value={formData.transportation}
                  onChange={(e) => setFormData({ ...formData, transportation: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Connected by road and air"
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
                  placeholder="Enter a detailed description for this city..."
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Link
              href="/admin/cities-towns"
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
