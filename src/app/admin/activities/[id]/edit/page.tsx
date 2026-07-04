"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, ArrowLeft, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { toast } from "sonner";

export default function EditActivityPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await fetch(`/api/admin/activities/${id}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          description: typeof data.description === "object" ? (data.description?.html || "") : (data.description || ""),
          difficulty: data.difficulty || "",
          durationDays: data.durationDays?.toString() || "",
          priceMin: data.priceMin?.toString() || "",
          priceMax: data.priceMax?.toString() || "",
          status: data.status || "DRAFT",
        });
        setCoverImageUrl(data.coverImageUrl || "");
      } catch {
        toast.error("Failed to load activity");
        router.push("/admin/activities");
      } finally {
        setLoading(false);
      }
    };
    fetchActivity();
  }, [id, router]);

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
    if (!formData.title || !formData.slug) {
      toast.error("Title and slug are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/admin/activities/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, coverImageUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update activity");
      toast.success("Activity updated successfully!");
      router.back();
    } catch (err: any) {
      toast.error(err.message || "Failed to update activity");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="mb-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">Edit Activity</h1>
        <p className="text-gray-600 mt-1">{formData.title}</p>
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
              <Input id="title" name="title" value={formData.title} onChange={handleInputChange} required />
            </div>
            <div className="space-y-1">
              <Label htmlFor="slug">Slug <span className="text-red-500">*</span></Label>
              <Input id="slug" name="slug" value={formData.slug} onChange={handleInputChange} required className="font-mono text-sm" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="difficulty">Difficulty</Label>
              <select id="difficulty" name="difficulty" value={formData.difficulty} onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500">
                <option value="">Select difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="durationDays">Duration (Days)</Label>
              <Input id="durationDays" name="durationDays" type="number" min="1" value={formData.durationDays} onChange={handleInputChange} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="priceMin">Min Price ($)</Label>
              <Input id="priceMin" name="priceMin" type="number" min="0" value={formData.priceMin} onChange={handleInputChange} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="priceMax">Max Price ($)</Label>
              <Input id="priceMax" name="priceMax" type="number" min="0" value={formData.priceMax} onChange={handleInputChange} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <Label htmlFor="status">Status <span className="text-red-500">*</span></Label>
              <select id="status" name="status" value={formData.status} onChange={handleInputChange} required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500">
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
              <RichTextEditor
                content={formData.description}
                onChange={(content) => setFormData({ ...formData, description: content })}
                placeholder="Detailed activity description..."
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting} className="bg-black hover:bg-gray-800 text-white">
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
