"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, Plus, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import { toast } from "sonner";

export default function NewEventPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [coverImagePublicId, setCoverImagePublicId] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    startDate: "",
    endDate: "",
    recurringYearly: false,
    highlights: ["", "", ""],
    quickFacts: [{ key: "", value: "" }],
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.startDate || !formData.endDate) {
      toast.error("Title, start date, and end date are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const highlights = formData.highlights.filter(h => h.trim() !== "");
      const quickFacts: Record<string, string> = {};
      formData.quickFacts.forEach(({ key, value }) => {
        if (key && value) {
          quickFacts[key] = value;
        }
      });

      const res = await fetch("/api/admin/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, coverImageUrl, coverImagePublicId, highlights, quickFacts }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create event");
      toast.success("Event created successfully!");
      router.back();
    } catch (err: any) {
      toast.error(err.message || "Failed to create event");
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
        <h1 className="text-3xl font-bold text-gray-900">New Event</h1>
        <p className="text-gray-600 mt-1">Create a new event or festival</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-gray-500" />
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
                placeholder="e.g., Himalayan Marathon 2026"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <option value="">Select category</option>
                <option value="Festival">Festival</option>
                <option value="Marathon">Marathon</option>
                <option value="Cultural">Cultural</option>
                <option value="Religious">Religious</option>
                <option value="Sports">Sports</option>
                <option value="Adventure">Adventure</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="startDate">Start Date <span className="text-red-500">*</span></Label>
              <Input
                id="startDate"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="endDate">End Date <span className="text-red-500">*</span></Label>
              <Input
                id="endDate"
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg mt-4">
            <input
              type="checkbox"
              id="recurringYearly"
              name="recurringYearly"
              checked={formData.recurringYearly}
              onChange={handleInputChange}
              className="w-4 h-4 rounded border-gray-300 accent-blue-600"
            />
            <Label htmlFor="recurringYearly" className="cursor-pointer m-0">
              This is a recurring yearly event
            </Label>
          </div>
        </div>

        {/* Cover Image Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cover Image</h2>
          <ImageUpload
            onUpload={(result) => { setCoverImageUrl(result.secure_url); setCoverImagePublicId(result.public_id); }}
            onRemove={() => { setCoverImageUrl(""); setCoverImagePublicId(""); }}
            currentImage={coverImageUrl}
            folder="visit-nepal/events"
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
                placeholder="Full event description with details about activities, schedule, etc..."
              />
            </div>

            <div className="space-y-2">
              <Label>Highlights</Label>
              <div className="space-y-2">
                {formData.highlights.map((highlight, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={highlight}
                      onChange={(e) => {
                        const newHighlights = [...formData.highlights];
                        newHighlights[index] = e.target.value;
                        setFormData({ ...formData, highlights: newHighlights });
                      }}
                      placeholder="e.g. Cultural performances"
                    />
                    {formData.highlights.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setFormData({ ...formData, highlights: formData.highlights.filter((_, i) => i !== index) })}
                        className="text-red-600 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setFormData({ ...formData, highlights: [...formData.highlights, ""] })}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Highlight
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Facts Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Facts</h2>
          <div className="space-y-3">
            {formData.quickFacts.map((fact, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={fact.key}
                  onChange={(e) => {
                    const newFacts = [...formData.quickFacts];
                    newFacts[index].key = e.target.value;
                    setFormData({ ...formData, quickFacts: newFacts });
                  }}
                  placeholder="Label (e.g., Location)"
                  className="w-1/3"
                />
                <Input
                  value={fact.value}
                  onChange={(e) => {
                    const newFacts = [...formData.quickFacts];
                    newFacts[index].value = e.target.value;
                    setFormData({ ...formData, quickFacts: newFacts });
                  }}
                  placeholder="Value (e.g., Kathmandu)"
                  className="flex-1"
                />
                {formData.quickFacts.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setFormData({ ...formData, quickFacts: formData.quickFacts.filter((_, i) => i !== index) })}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormData({ ...formData, quickFacts: [...formData.quickFacts, { key: "", value: "" }] })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Fact
            </Button>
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
            {isSubmitting ? "Saving..." : "Save Event"}
          </Button>
        </div>
      </form>
    </div>
  );
}
