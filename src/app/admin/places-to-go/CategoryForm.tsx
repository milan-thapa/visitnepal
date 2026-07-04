"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ArrowLeft, Link as LinkIcon, Check, LayoutGrid, MapPin, BookOpen, Activity, Calendar, FileText, ImageIcon, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import Link from "next/link";
import ImageUpload, { ImageUploadSmall } from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";

interface ItemDraft {
  id?: string;
  name: string;
  imageUrl: string;
  imagePublicId?: string;
  linkUrl: string;
  order: number;
  description?: string;
}

interface CategoryFormProps {
  categoryId?: string;
}

// Content type options with their admin paths
const CONTENT_TYPES = [
  { value: "generic", label: "Generic Items", icon: LayoutGrid, path: null, description: "Standard items with custom fields" },
  { value: "provinces", label: "Provinces", icon: MapPin, path: "provinces", description: "Nepal's federal provinces" },
  { value: "protected-areas", label: "Protected Areas", icon: Activity, path: "protected-areas", description: "National parks and wildlife reserves" },
  { value: "cities-towns", label: "Cities & Towns", icon: MapPin, path: "cities-towns", description: "Urban centers and municipalities" },
  { value: "eight-thousanders", label: "Eight-Thousanders", icon: Activity, path: "eight-thousanders", description: "Mountains above 8,000m" },
  { value: "pilgrimage-sites", label: "Pilgrimage Sites", icon: BookOpen, path: "pilgrimage-sites", description: "Sacred religious sites" },
  { value: "mid-hills", label: "Mid-Hill Regions", icon: MapPin, path: "mid-hills", description: "Hill regions and settlements" },
  { value: "world-heritage", label: "World Heritage", icon: ImageIcon, path: "world-heritage", description: "UNESCO World Heritage Sites" },
];

function ItemRow({ item, index, onDeleteClick, adminPath }: {
  item: ItemDraft;
  index: number;
  onDeleteClick: (index: number) => void;
  adminPath: string | null;
}) {

  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
          {index + 1}
        </span>
        <div className="flex items-center gap-3">
          {item.imageUrl && (
            <img 
              src={item.imageUrl} 
              alt={item.name} 
              className="h-6 w-6 rounded-md object-cover"
              key={`${item.id}-${item.imageUrl}`}
            />
          )}
          <span className="font-medium text-gray-900">{item.name}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {adminPath && item.id && (
          <Link href={`/admin/places-to-go/${item.id}/edit/item`} className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg">
            Edit
          </Link>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onDeleteClick(index)}
          className="h-8 px-3 text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
        >
          <Trash2 className="h-4 w-4 mr-1" />
          Delete
        </Button>
      </div>
    </div>
  );
}

export default function CategoryForm({ categoryId }: CategoryFormProps) {
  const router = useRouter();
  const isEdit = !!categoryId;
  const searchParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [contentType, setContentType] = useState(searchParams.get('contentType') || "generic");
  const [order, setOrder] = useState(0);
  const [items, setItems] = useState<ItemDraft[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [deleteItemIndex, setDeleteItemIndex] = useState<number | null>(null);

  // Get admin path from selected content type
  const selectedContentType = CONTENT_TYPES.find(ct => ct.value === contentType);
  const adminPath = selectedContentType?.path || null;

  // Auto-generate slug from name (only on create)
  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEdit) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    }
  };

  // Redirect to dedicated admin page if content type is selected and user wants to manage that content directly
  const handleDirectManage = () => {
    if (adminPath && !isEdit) {
      router.push(`/admin/${adminPath}/new`);
    }
  };

  // Load existing data when editing
  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const res = await fetch(`/api/admin/places-to-go/${categoryId}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setName(data.name);
        setSlug(data.slug);
        setContentType(data.contentType || "generic");
        setOrder(data.order ?? 0);
        setItems(
          (data.items ?? []).map((it: any) => ({
            id: it.id,
            name: it.name,
            imageUrl: it.imageUrl,
            linkUrl: it.linkUrl,
            order: it.order,
          }))
        );
      } catch {
        toast.error("Failed to load category");
      } finally {
        setLoading(false);
      }
    })();
  }, [isEdit, categoryId]);

  const removeItem = (index: number) => {
    setItems((prev) => {
      const newItems = prev.filter((_, i) => i !== index);
      return newItems.map((it, i) => ({ ...it, order: i }));
    });
  };

  const handleDeleteItem = () => {
    if (deleteItemIndex !== null) {
      removeItem(deleteItemIndex);
      setDeleteItemIndex(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) {
      toast.error("Name and slug are required");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim(),
        contentType,
        order,
        items: items.map((it, idx) => ({ ...it, order: idx })),
      };

      const res = await fetch(
        isEdit ? `/api/admin/places-to-go/${categoryId}` : "/api/admin/places-to-go",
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

      toast.success(isEdit ? "Category updated" : "Category created");
      router.push("/admin/places-to-go");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <Link
            href="/admin/places-to-go"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-2 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Places to Go
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {isEdit ? "Edit Category" : "New Category"}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {isEdit ? "Update category details and items" : "Create a new category for the homepage"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Category fields */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Category Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Name <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Provinces"
                className="h-10"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Slug <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. provinces"
                className="h-10 font-mono"
                required
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Content Type <span className="text-red-500">*</span>
              </label>
              <div className="text-xs text-gray-500 mb-2">
                Select the type of content this category will manage. This determines the admin interface and form fields.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CONTENT_TYPES.map((type) => {
                  const Icon = type.icon;
                  const isSelected = contentType === type.value;
                  return (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setContentType(type.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        isSelected
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className={`h-5 w-5 mb-2 ${isSelected ? "text-black" : "text-gray-500"}`} />
                      <div className="font-medium text-sm text-gray-900">{type.label}</div>
                      <div className="text-xs text-gray-500 mt-1">{type.description}</div>
                    </button>
                  );
                })}
              </div>
              {adminPath && !isEdit && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800 mb-2">
                    This content type has a dedicated admin interface with specialized fields.
                  </p>
                  <button
                    type="button"
                    onClick={handleDirectManage}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                  >
                    Go to {selectedContentType?.label} Admin
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Display Order</label>
              <Input
                type="number"
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                min={0}
                className="h-10 w-32"
              />
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Items</h2>
            {adminPath ? (
              <Link href={`/admin/${adminPath}/new`} className="inline-flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-lg text-sm">
                <Plus className="h-4 w-4" />
                Add Item
              </Link>
            ) : (
              <span className="text-sm text-gray-400">Save category first to add items</span>
            )}
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
              <LayoutGrid className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium mb-2">No items yet</p>
              <p className="text-gray-400 text-sm mb-4">
                {adminPath ? "Click 'Add Item' to create your first item" : "Save the category first to add items"}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item, index) => (
                <ItemRow
                  key={index}
                  item={item}
                  index={index}
                  onDeleteClick={setDeleteItemIndex}
                  adminPath={adminPath}
                />
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <Link href="/admin/places-to-go">
            <Button type="button" variant="outline" className="w-full sm:w-auto">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto bg-black hover:bg-gray-800 text-white"
          >
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Category"}
          </Button>
        </div>
      </form>

      <ConfirmationDialog
        isOpen={deleteItemIndex !== null}
        onClose={() => setDeleteItemIndex(null)}
        onConfirm={handleDeleteItem}
        title="Delete Item"
        message={`Delete "${items[deleteItemIndex || 0]?.name || "this item"}"? This cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}
