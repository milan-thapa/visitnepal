"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import { toast } from "sonner";

export default function NewActivityPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverImageUrl, setCoverImageUrl] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    difficulty: "",
    durationDays: "",
    priceMin: "",
    priceMax: "",
    status: "DRAFT",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Auto-generate slug when title changes (only if slug is empty)
    if (name === "title" && value && !formData.slug) {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
      setFormData((prev) => ({ ...prev, slug }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/activities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, coverImageUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create activity");
      toast.success("Activity created successfully!");
      router.back();
    } catch (err: any) {
      toast.error(err.message || "Failed to create activity");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="mb-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">New Activity</h1>
        <p className="text-gray-600 mt-1">Create a new activity</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Mountain className="h-5 w-5 text-gray-500" />
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="title">Title <span className="text-red-500">*</span></Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="e.g., Annapurna Base Camp Trek"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="slug">Slug <span className="text-red-500">*</span></Label>
              <Input
                id="slug"
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                required
                placeholder="e.g., annapurna-base-camp"
                className="font-mono text-sm"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="difficulty">Difficulty</Label>
              <select
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <option value="">Select difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="durationDays">Duration (Days)</Label>
              <Input
                id="durationDays"
                name="durationDays"
                type="number"
                value={formData.durationDays}
                onChange={handleInputChange}
                min="1"
                placeholder="e.g., 10"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="priceMin">Min Price ($)</Label>
              <Input
                id="priceMin"
                name="priceMin"
                type="number"
                value={formData.priceMin}
                onChange={handleInputChange}
                min="0"
                placeholder="e.g., 800"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="priceMax">Max Price ($)</Label>
              <Input
                id="priceMax"
                name="priceMax"
                type="number"
                value={formData.priceMax}
                onChange={handleInputChange}
                min="0"
                placeholder="e.g., 1200"
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <Label htmlFor="status">Status <span className="text-red-500">*</span></Label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cover Image Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cover Image</h2>
          <ImageUpload
            onUpload={(result) => setCoverImageUrl(result.secure_url)}
            onRemove={() => setCoverImageUrl("")}
            currentImage={coverImageUrl}
            folder="visit-nepal/activities"
          />
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Content</h2>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="description">Description <span className="text-red-500">*</span></Label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500 resize-y"
                placeholder="Full activity description..."
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gray-900 hover:bg-gray-800 text-white"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? "Saving..." : "Save Activity"}
          </Button>
        </div>
      </form>
    </div>
  );
}
