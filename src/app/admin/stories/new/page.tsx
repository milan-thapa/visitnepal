"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";
import MultiStepWizard, { Step } from "@/components/ui/MultiStepWizard";
import { toast } from "sonner";

export default function NewStoryPage() {
  const router = useRouter();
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

  const handleSubmit = async () => {
    if (!formData.title || !formData.slug || !formData.excerpt || !coverImage) {
      toast.error("Title, slug, excerpt, and cover image are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, coverImage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create story");
      toast.success("Story created successfully!");
      router.push("/admin/stories");
    } catch (err: any) {
      toast.error(err.message || "Failed to create story");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps: Step[] = [
    {
      id: "basic-info",
      title: "Basic Information",
      description: "Enter the story details",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="e.g., Top 5 Treks in Nepal"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug *</Label>
              <div className="flex gap-2">
                <Input
                  id="slug"
                  name="slug"
                  value={formData.slug}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., top-5-treks-nepal"
                  className="flex-1 font-mono text-sm"
                />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="category">Category *</Label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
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
      ),
      validate: () => !!(formData.title && formData.slug && formData.category),
    },
    {
      id: "excerpt",
      title: "Excerpt",
      description: "Add a brief summary",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt *</Label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleInputChange}
              required
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500 resize-y"
              placeholder="Brief summary for story cards and listings..."
            />
            <p className="text-xs text-gray-500">
              {formData.excerpt.length}/200 characters recommended
            </p>
          </div>
        </div>
      ),
      validate: () => !!formData.excerpt,
    },
    {
      id: "content",
      title: "Content",
      description: "Write your story",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Story Content *</Label>
            <RichTextEditor
              content={formData.content}
              onChange={(content) => setFormData({ ...formData, content })}
              placeholder="Write your full story here..."
            />
          </div>
        </div>
      ),
      validate: () => !!formData.content,
    },
    {
      id: "image",
      title: "Cover Image",
      description: "Upload a cover image",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Cover Image *</Label>
            <ImageUpload
              onUpload={(result) => setCoverImage(result.secure_url)}
              onRemove={() => setCoverImage("")}
              currentImage={coverImage}
              folder="visit-nepal/stories"
            />
          </div>
        </div>
      ),
      validate: () => !!coverImage,
    },
    {
      id: "publishing",
      title: "Publishing",
      description: "Set publishing options",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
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
                <option value="SCHEDULED">Scheduled</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="publishAt">Publish Date</Label>
              <Input
                id="publishAt"
                name="publishAt"
                type="datetime-local"
                value={formData.publishAt}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Write Story</h1>
          <p className="text-gray-600 mt-1">Create a new blog story</p>
        </div>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className="max-w-4xl">
        <MultiStepWizard
          steps={steps}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Publish Story"
          submitButtonIcon={<Save className="w-4 h-4 mr-2" />}
          onCancel={() => router.back()}
        />
      </form>
    </div>
  );
}
