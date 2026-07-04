"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import RichTextEditor from "./RichTextEditor";

interface TravelInfoFormProps {
  initialData?: {
    id?: string;
    title?: string;
    slug?: string;
    category?: string;
    subcategory?: string;
    content?: any;
    status?: string;
    order?: number;
  };
}

const categories = [
  { value: "getting-here", label: "Getting Here" },
  { value: "accommodation", label: "Accommodation" },
  { value: "transportation", label: "Transportation" },
  { value: "travel-essentials", label: "Travel Essentials" },
  { value: "travel-guides", label: "Travel Guides" },
];

// Extract HTML from a content Json field (may be string or {html:...} object)
function extractHtml(content: any): string {
  if (!content) return "";
  if (typeof content === "string") return content;
  if (typeof content === "object") {
    if (content.html) return content.html;
    if (content.text) return content.text;
    // Fallback: try to stringify meaningful keys
    return JSON.stringify(content, null, 2);
  }
  return "";
}

export default function TravelInfoForm({ initialData }: TravelInfoFormProps) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: initialData?.title ?? "",
    slug: initialData?.slug ?? "",
    category: initialData?.category ?? "getting-here",
    subcategory: initialData?.subcategory ?? "",
    status: initialData?.status ?? "DRAFT",
    order: initialData?.order ?? 0,
    contentText: extractHtml(initialData?.content),
  });

  const set =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFormData((p) => ({ ...p, [field]: e.target.value }));
    };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((p) => ({
      ...p,
      title,
      slug: isEdit ? p.slug : (!p.slug ? title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-") : p.slug),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.slug || !formData.category) {
      toast.error("Title, slug, and category are required");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        slug: formData.slug,
        category: formData.category,
        subcategory: formData.subcategory,
        status: formData.status,
        order: Number(formData.order),
        // Store content as a proper Json object with a "text" key
        content: { text: formData.contentText },
      };

      const res = await fetch(
        isEdit ? `/api/admin/travel-info/${initialData!.id}` : "/api/admin/travel-info",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Save failed");
      }

      toast.success(isEdit ? "Travel info updated" : "Travel info created");
      router.push("/admin/travel-info");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to save");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <Link
        href="/admin/travel-info"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Travel Info
      </Link>

      {/* Title & Slug */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-semibold text-gray-800">Basic Information</h2>

        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={handleTitleChange}
            placeholder="Getting to Nepal by Air"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">/travel/</span>
            <Input
              id="slug"
              value={formData.slug}
              onChange={set("slug")}
              placeholder="getting-to-nepal-by-air"
              className="font-mono text-sm"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <select
              id="category"
              value={formData.category}
              onChange={set("category")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black"
              required
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subcategory">Subcategory</Label>
            <Input
              id="subcategory"
              value={formData.subcategory}
              onChange={set("subcategory")}
              placeholder="By Air, By Land, Hotels…"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              value={formData.status}
              onChange={set("status")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="order">Display Order</Label>
            <Input
              id="order"
              type="number"
              min="0"
              value={formData.order}
              onChange={set("order")}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
        <h2 className="font-semibold text-gray-800">Content</h2>
        <RichTextEditor
          content={formData.contentText}
          onChange={(content) => setFormData({ ...formData, contentText: content })}
          placeholder="Write your travel information here…"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting} className="bg-black hover:bg-gray-800 text-white px-8">
          <Save className="h-4 w-4 mr-2" />
          {isSubmitting ? "Saving…" : isEdit ? "Save Changes" : "Create"}
        </Button>
        <Link href="/admin/travel-info">
          <Button type="button" variant="outline">Cancel</Button>
        </Link>
      </div>
    </form>
  );
}
