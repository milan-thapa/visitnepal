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

export default function EditDestinationPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [coverImagePublicId, setCoverImagePublicId] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    region: "",
    shortDesc: "",
    content: "",
    latitude: "",
    longitude: "",
    altitude: "",
    bestSeason: "",
    metaTitle: "",
    metaDescription: "",
    status: "DRAFT",
    publishAt: "",
  });

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const res = await fetch(`/api/admin/destinations/${id}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          region: data.region || "",
          shortDesc: data.shortDesc || "",
          // content is stored as {html: "..."} or plain string — extract to flat string for the textarea
          content: (() => {
            const c = data.content;
            if (!c) return "";
            if (typeof c === "string") return c;
            if (typeof c === "object") {
              if (typeof c.html === "string") return c.html;
              if (typeof c.text === "string") return c.text;
              return JSON.stringify(c, null, 2);
            }
            return "";
          })(),
          latitude: data.latitude?.toString() || "",
          longitude: data.longitude?.toString() || "",
          altitude: data.altitude || "",
          bestSeason: data.bestSeason || "",
          metaTitle: data.metaTitle || "",
          metaDescription: data.metaDescription || "",
          status: data.status || "DRAFT",
          publishAt: data.publishAt ? new Date(data.publishAt).toISOString().slice(0, 16) : "",
        });
        setCoverImageUrl(data.coverImageUrl || "");
        setCoverImagePublicId(data.coverImagePublicId || "");
      } catch {
        toast.error("Failed to load destination");
        router.push("/admin/destinations");
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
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

  const generateSlug = () => {
    if (formData.title) {
      const slug = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      setFormData((prev) => ({ ...prev, slug }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.slug || !formData.region || !formData.shortDesc) {
      toast.error("Title, slug, region, and short description are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/admin/destinations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, coverImageUrl, coverImagePublicId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update destination");
      toast.success("Destination updated successfully!");
      router.push("/admin/destinations");
    } catch (err: any) {
      toast.error(err.message || "Failed to update destination");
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
          <h1 className="text-3xl font-bold text-gray-900">Edit Destination</h1>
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
              <div className="flex gap-2">
                <Input id="slug" name="slug" value={formData.slug} onChange={handleInputChange} required className="flex-1" />
                <Button type="button" variant="outline" size="icon" onClick={generateSlug} className="shrink-0">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="region">Region *</Label>
              <select id="region" name="region" value={formData.region} onChange={handleInputChange} required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500">
                <option value="">Select region</option>
                <option value="HILLS">Hills</option>
                <option value="HIMALAYA">Himalaya</option>
                <option value="TERAI">Terai</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="shortDesc">Short Description *</Label>
              <Input id="shortDesc" name="shortDesc" value={formData.shortDesc} onChange={handleInputChange} required />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Content</h2>
          <div className="space-y-2">
            <Label htmlFor="content">Detailed Description</Label>
            <RichTextEditor
              content={formData.content}
              onChange={(content) => setFormData({ ...formData, content })}
              placeholder="Enter detailed description..."
            />
          </div>
        </div>

        {/* Cover Image */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Cover Image</h2>
          <ImageUpload
            onUpload={(result) => { setCoverImageUrl(result.secure_url); setCoverImagePublicId(result.public_id); }}
            onRemove={() => { setCoverImageUrl(""); setCoverImagePublicId(""); }}
            currentImage={coverImageUrl}
            folder="visit-nepal/destinations"
          />
        </div>

        {/* Location */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Location & Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude</Label>
              <Input id="latitude" name="latitude" type="number" step="any" value={formData.latitude} onChange={handleInputChange} placeholder="e.g., 28.2096" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude</Label>
              <Input id="longitude" name="longitude" type="number" step="any" value={formData.longitude} onChange={handleInputChange} placeholder="e.g., 83.9856" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="altitude">Altitude</Label>
              <Input id="altitude" name="altitude" value={formData.altitude} onChange={handleInputChange} placeholder="e.g., 822m" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bestSeason">Best Season</Label>
            <select id="bestSeason" name="bestSeason" value={formData.bestSeason} onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500">
              <option value="">Select season</option>
              <option value="Spring">Spring (March - May)</option>
              <option value="Summer">Summer (June - August)</option>
              <option value="Autumn">Autumn (September - November)</option>
              <option value="Winter">Winter (December - February)</option>
            </select>
          </div>
        </div>

        {/* SEO */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">SEO</h2>
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input id="metaTitle" name="metaTitle" value={formData.metaTitle} onChange={handleInputChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaDescription">Meta Description</Label>
            <textarea id="metaDescription" name="metaDescription" value={formData.metaDescription} onChange={handleInputChange}
              rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500" />
          </div>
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
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="publishAt">Publish Date</Label>
              <Input id="publishAt" name="publishAt" type="datetime-local" value={formData.publishAt} onChange={handleInputChange} />
            </div>
          </div>
        </div>

        {/* Actions */}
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
