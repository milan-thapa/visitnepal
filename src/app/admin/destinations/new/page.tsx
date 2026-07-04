"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import MultiStepWizard, { Step } from "@/components/ui/MultiStepWizard";
import { toast } from "sonner";

export default function NewDestinationPage() {
  const router = useRouter();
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

  const validateStep1 = () =>
    !!(formData.title && formData.slug && formData.region && formData.shortDesc);
  const validateStep2 = () => !!formData.content;
  const validateStep3 = () => !!coverImageUrl;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/destinations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          coverImageUrl,
          coverImagePublicId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create destination");
      }

      toast.success("Destination created successfully!");
      router.push("/admin/destinations");
    } catch (err: any) {
      toast.error(err.message || "Failed to create destination");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps: Step[] = [
    {
      id: "basic-info",
      title: "Basic Information",
      description: "Enter the destination details",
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
                placeholder="e.g., Pokhara"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug *</Label>
              <Input
                id="slug"
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                required
                placeholder="e.g., pokhara"
                className="font-mono text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="region">Region *</Label>
              <select
                id="region"
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <option value="">Select region</option>
                <option value="HILLS">Hills</option>
                <option value="HIMALAYA">Himalaya</option>
                <option value="TERAI">Terai</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="shortDesc">Short Description *</Label>
            <Input
              id="shortDesc"
              name="shortDesc"
              value={formData.shortDesc}
              onChange={handleInputChange}
              required
              placeholder="Brief description for cards and listings"
            />
          </div>
        </div>
      ),
      validate: validateStep1,
    },
    {
      id: "content",
      title: "Content",
      description: "Add detailed description",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">Detailed Description *</Label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              required
              rows={10}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500 resize-y"
              placeholder="Full destination description..."
            />
          </div>
        </div>
      ),
      validate: validateStep2,
    },
    {
      id: "location",
      title: "Location & Details",
      description: "Add location and seasonal info",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                name="latitude"
                type="number"
                step="any"
                value={formData.latitude}
                onChange={handleInputChange}
                placeholder="e.g., 28.2096"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                name="longitude"
                type="number"
                step="any"
                value={formData.longitude}
                onChange={handleInputChange}
                placeholder="e.g., 83.9856"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="altitude">Altitude</Label>
              <Input
                id="altitude"
                name="altitude"
                value={formData.altitude}
                onChange={handleInputChange}
                placeholder="e.g., 822m"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bestSeason">Best Season</Label>
            <select
              id="bestSeason"
              name="bestSeason"
              value={formData.bestSeason}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              <option value="">Select season</option>
              <option value="Spring">Spring (March - May)</option>
              <option value="Summer">Summer (June - August)</option>
              <option value="Autumn">Autumn (September - November)</option>
              <option value="Winter">Winter (December - February)</option>
            </select>
          </div>
        </div>
      ),
      isOptional: true,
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
              onUpload={(result) => {
                setCoverImageUrl(result.secure_url);
                setCoverImagePublicId(result.public_id);
              }}
              onRemove={() => {
                setCoverImageUrl("");
                setCoverImagePublicId("");
              }}
              currentImage={coverImageUrl}
              folder="visit-nepal/destinations"
            />
          </div>
        </div>
      ),
      validate: validateStep3,
    },
    {
      id: "seo",
      title: "SEO",
      description: "Optimize for search engines",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input
              id="metaTitle"
              name="metaTitle"
              value={formData.metaTitle}
              onChange={handleInputChange}
              placeholder="Override default page title"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaDescription">Meta Description</Label>
            <textarea
              id="metaDescription"
              name="metaDescription"
              value={formData.metaDescription}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              placeholder="Description for search engines (150-160 chars)"
            />
          </div>
        </div>
      ),
      isOptional: true,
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
                <option value="ARCHIVED">Archived</option>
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
              <p className="text-xs text-gray-500">Required when status is "Scheduled"</p>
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
          <h1 className="text-3xl font-bold text-gray-900">New Destination</h1>
          <p className="text-gray-600 mt-1">Create a new destination</p>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="max-w-4xl">
        <MultiStepWizard
          steps={steps}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Save Destination"
          submitButtonIcon={<Save className="w-4 h-4 mr-2" />}
          onCancel={() => router.back()}
        />
      </form>
    </div>
  );
}
