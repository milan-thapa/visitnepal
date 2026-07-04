"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Plus, X, Mountain } from "lucide-react";
import { toast } from "sonner";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";

interface EightThousanderFormProps {
  eightThousanderId?: string;
}

export default function EightThousanderForm({ eightThousanderId }: EightThousanderFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    nepaliName: "",
    height: "",
    location: "",
    firstClimbed: "",
    difficulty: "",
    description: "",
    imageUrl: "",
    order: 0,
    bestSeason: "",
    duration: "",
    permitRequired: false,
    baseCamp: "",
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
    if (eightThousanderId) {
      fetchEightThousander();
    }
  }, [eightThousanderId]);

  const fetchEightThousander = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/eight-thousanders/${eightThousanderId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          name: data.name || "",
          slug: data.slug || "",
          nepaliName: data.nepaliName || "",
          height: data.height || "",
          location: data.location || "",
          firstClimbed: data.firstClimbed?.toString() || "",
          difficulty: data.difficulty || "",
          description: extractHtml(data.description),
          imageUrl: data.imageUrl || "",
          order: data.order || 0,
          bestSeason: data.bestSeason || "",
          duration: data.duration || "",
          permitRequired: data.permitRequired || false,
          baseCamp: data.baseCamp || "",
        });
      } else {
        toast.error("Failed to load eight-thousander");
      }
    } catch (error) {
      console.error("Error fetching eight-thousander:", error);
      toast.error("Failed to load eight-thousander");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = eightThousanderId ? `/api/admin/eight-thousanders/${eightThousanderId}` : "/api/admin/eight-thousanders";
      const method = eightThousanderId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          firstClimbed: parseInt(formData.firstClimbed) || 0,
        }),
      });

      if (response.ok) {
        toast.success(eightThousanderId ? "Eight-thousander updated successfully" : "Eight-thousander created successfully");
        router.push("/admin/eight-thousanders");
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to save eight-thousander");
      }
    } catch (error) {
      console.error("Error saving eight-thousander:", error);
      toast.error("Failed to save eight-thousander");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <Link href="/admin/eight-thousanders" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Eight-Thousanders</span>
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          {eightThousanderId ? "Edit Eight-Thousander" : "Add New Eight-Thousander"}
        </h1>
      </div>

      {loading && eightThousanderId ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Mountain className="h-5 w-5 text-gray-500" />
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
                <label className="block text-sm font-medium text-gray-700">Nepali Name</label>
                <input
                  type="text"
                  value={formData.nepaliName}
                  onChange={(e) => setFormData({ ...formData, nepaliName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Height</label>
                <input
                  type="text"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. 8,848.86 m"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Mahalangur Himalaya"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">First Climbed Year</label>
                <input
                  type="number"
                  value={formData.firstClimbed}
                  onChange={(e) => setFormData({ ...formData, firstClimbed: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. 1953"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Difficulty</label>
                <input
                  type="text"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Extremely Difficult"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Best Season</label>
                <input
                  type="text"
                  value={formData.bestSeason}
                  onChange={(e) => setFormData({ ...formData, bestSeason: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Spring and Autumn"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Duration</label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. 50-60 days"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Base Camp</label>
                <input
                  type="text"
                  value={formData.baseCamp}
                  onChange={(e) => setFormData({ ...formData, baseCamp: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="e.g. Everest Base Camp (5,364m)"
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

              <div className="space-y-1 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="permitRequired"
                  checked={formData.permitRequired}
                  onChange={(e) => setFormData({ ...formData, permitRequired: e.target.checked })}
                  className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
                />
                <label htmlFor="permitRequired" className="block text-sm font-medium text-gray-700">Permit Required</label>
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
                  placeholder="Enter a detailed description for this eight-thousander..."
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Link
              href="/admin/eight-thousanders"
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
