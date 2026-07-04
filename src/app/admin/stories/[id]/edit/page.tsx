"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { toast } from "sonner";

export default function EditStoryPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverImage, setCoverImage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    status: "DRAFT",
    publishAt: "",
  });

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const res = await fetch(`/api/admin/stories/${id}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          excerpt: data.excerpt || "",
          content: typeof data.content === "object" ? (data.content?.html || "") : (data.content || ""),
          category: data.category || "",
          status: data.status || "DRAFT",
          publishAt: data.publishAt ? new Date(data.publishAt).toISOString().slice(0, 16) : "",
        });
        setCoverImage(data.coverImage || "");
      } catch {
        toast.error("Failed to load story");
        router.push("/admin/stories");
      } finally {
        setLoading(false);
      }
    };
    fetchStory();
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
    if (!formData.title || !formData.slug || !formData.excerpt) {
      toast.error("Title, slug, and excerpt are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/admin/stories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, coverImage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update story");
      toast.success("Story updated successfully!");
      router.push("/admin/stories");
    } catch (err: any) {
      toast.error(err.message || "Failed to update story");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Story</h1>
          <p className="text-gray-600 mt-1">{formData.title}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" name="title" value={formData.title} onChange={handleInputChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug *</Label>
              <Input id="slug" name="slug" value={formData.slug} onChange={handleInputChange} required className="font-mono text-sm" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="category">Category</Label>
              <select id="category" name="category" value={formData.category} onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500">
                <option value="">Select category</option>
                <option value="Trekking">Trekking</option>
                <option value="Culture">Culture</option>
                <option value="Adventure">Adventure</option>
                <option value="Wildlife">Wildlife</option>
                <option value="Heritage">Heritage</option>
                <option value="Food">Food</option>
                <option value="Travel Tips">Travel Tips</option>
              </select>
            </div>
          </div>
        </div>

        {/* Excerpt */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Excerpt</h2>
          <textarea id="excerpt" name="excerpt" value={formData.excerpt} onChange={handleInputChange}
            rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500 resize-y"
            placeholder="Brief summary for story cards..." />
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Story Content</h2>
          <RichTextEditor
            content={formData.content}
            onChange={(content) => setFormData({ ...formData, content })}
            placeholder="Write your full story here..."
          />
        </div>

        {/* Cover Image */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Cover Image</h2>
          <ImageUpload
            onUpload={(result) => setCoverImage(result.secure_url)}
            onRemove={() => setCoverImage("")}
            currentImage={coverImage}
            folder="visit-nepal/stories"
          />
        </div>

        {/* Publishing */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Publishing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <select id="status" name="status" value={formData.status} onChange={handleInputChange} required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="SCHEDULED">Scheduled</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="publishAt">Publish Date</Label>
              <Input id="publishAt" name="publishAt" type="datetime-local" value={formData.publishAt} onChange={handleInputChange} />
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
