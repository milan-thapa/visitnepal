"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Plus, Trash2, GripVertical, FileText, LayoutTemplate, Eye } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Block {
  id: string;
  type: "text" | "image" | "cta";
  content: string;
  subtitle?: string;
  imageUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
}

interface PageFormProps {
  initialData?: {
    id?: string;
    title?: string;
    slug?: string;
    status?: string;
    imageUrl?: string;
    blocks?: any;
  };
}

function extractBlocks(raw: any): Block[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw as Block[];
  return [];
}

const BLOCK_LABELS: Record<Block["type"], string> = {
  text: "Text Content",
  image: "Image",
  cta: "Call to Action",
};

function SortableBlock({ block, idx, updateBlock, removeBlock }: { block: Block; idx: number; updateBlock: (idx: number, patch: Partial<Block>) => void; removeBlock: (idx: number) => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="border border-gray-200 rounded-xl p-4 bg-gray-50 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button {...attributes} {...listeners} className="cursor-grab hover:cursor-grabbing">
            <GripVertical className="h-4 w-4 text-gray-300" />
          </button>
          <span className="text-sm font-semibold text-gray-700">{BLOCK_LABELS[block.type]}</span>
        </div>
        <button
          type="button"
          onClick={() => removeBlock(idx)}
          className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {(block.type === "text" || block.type === "cta") && (
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-600">
            {block.type === "cta" ? "Heading" : "Content"}
          </label>
          {block.type === "text" ? (
            <RichTextEditor
              content={block.content}
              onChange={(content) => updateBlock(idx, { content })}
              placeholder="Enter content…"
            />
          ) : (
            <input
              type="text"
              value={block.content}
              onChange={(e) => updateBlock(idx, { content: e.target.value })}
              placeholder="Ready to Explore?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>
      )}

      {block.type === "image" && (
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-600">Image</label>
          <ImageUpload
            currentImage={block.imageUrl}
            onUpload={(r) => updateBlock(idx, { imageUrl: r.secure_url, content: r.secure_url })}
            onRemove={() => updateBlock(idx, { imageUrl: undefined, content: "" })}
            folder="visit-nepal/pages"
          />
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">Caption (optional)</label>
            <input
              type="text"
              value={block.subtitle ?? ""}
              onChange={(e) => updateBlock(idx, { subtitle: e.target.value })}
              placeholder="Image caption…"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      {block.type === "cta" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">Button Text</label>
            <input
              type="text"
              value={block.buttonText ?? ""}
              onChange={(e) => updateBlock(idx, { buttonText: e.target.value })}
              placeholder="Explore Now"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">Button URL</label>
            <input
              type="text"
              value={block.buttonUrl ?? ""}
              onChange={(e) => updateBlock(idx, { buttonUrl: e.target.value })}
              placeholder="/destinations"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function PageForm({ initialData }: PageFormProps) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [status, setStatus] = useState(initialData?.status ?? "DRAFT");
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl ?? "");
  const [blocks, setBlocks] = useState<Block[]>(() => {
    const extracted = extractBlocks(initialData?.blocks);
    return extracted.map((block, idx) => ({ ...block, id: block.id || `block-${idx}` }));
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setTitle(v);
    if (!isEdit) {
      setSlug(v.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-"));
    }
  };

  const addBlock = (type: Block["type"]) => {
    setBlocks((p) => [...p, { id: `block-${Date.now()}`, type, content: "" }]);
  };

  const updateBlock = (idx: number, patch: Partial<Block>) => {
    setBlocks((p) => p.map((b, i) => (i === idx ? { ...b, ...patch } : b)));
  };

  const removeBlock = (idx: number) => {
    setBlocks((p) => p.filter((_, i) => i !== idx));
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      toast.error("Title and slug are required");
      return;
    }

    setIsSubmitting(true);
    try {
      const blocksToSave = blocks.map(({ id, ...rest }) => rest);
      const res = await fetch(
        isEdit ? `/api/admin/pages/${initialData!.id}` : "/api/admin/pages",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: title.trim(), slug: slug.trim(), status, imageUrl, blocks: blocksToSave }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Save failed");
      }

      toast.success(isEdit ? "Page updated" : "Page created");
      router.back();
    } catch (err: any) {
      toast.error(err.message || "Failed to save page");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showPreview) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <button onClick={() => setShowPreview(false)} className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Edit</span>
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Preview: {title}</h1>
          </div>
          <button
            onClick={() => setShowPreview(false)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            <Eye className="h-4 w-4" />
            Close Preview
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8">
          {imageUrl && (
            <div className="relative h-[40vh] sm:h-[50vh] mb-8 rounded-xl overflow-hidden">
              <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h1 className="text-5xl font-bold text-white">{title}</h1>
              </div>
            </div>
          )}

          <div className="max-w-4xl mx-auto space-y-8">
            {blocks.map((block, idx) => (
              <div key={block.id}>
                {block.type === "text" && (
                  <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: block.content }} />
                )}
                {block.type === "image" && (
                  <div className="rounded-xl overflow-hidden">
                    <img src={block.imageUrl} alt="" className="w-full" />
                    {block.subtitle && <p className="text-sm text-gray-500 mt-2 text-center">{block.subtitle}</p>}
                  </div>
                )}
                {block.type === "cta" && (
                  <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{block.content}</h2>
                    {block.buttonText && block.buttonUrl && (
                      <a href={block.buttonUrl} className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        {block.buttonText}
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/pages" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Pages</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{isEdit ? "Edit Page" : "Create New Page"}</h1>
          <p className="text-gray-600">{isEdit ? "Update page content and settings" : "Create a new custom page for your website"}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowPreview(true)}
          className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          <Eye className="h-4 w-4" />
          Preview
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Page Details */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Page Details</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Page Title *</label>
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="About Us"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">URL Slug *</label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="about-us"
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <p className="text-xs text-gray-400">Page will be available at /{slug}</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Cover Image</label>
              <ImageUpload
                currentImage={imageUrl}
                onUpload={(r) => setImageUrl(r.secure_url)}
                onRemove={() => setImageUrl("")}
                folder="visit-nepal/pages"
              />
            </div>
          </div>
        </div>

        {/* Content Blocks */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 rounded-lg">
                <LayoutTemplate className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Content Blocks</h2>
            </div>
            <span className="text-xs text-gray-400">{blocks.length} block{blocks.length !== 1 ? "s" : ""}</span>
          </div>

          {blocks.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
              No blocks yet — add one below.
            </p>
          )}

          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-4">
                {blocks.map((block, idx) => (
                  <SortableBlock key={block.id} block={block} idx={idx} updateBlock={updateBlock} removeBlock={removeBlock} />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {/* Add block buttons */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
            {(["text", "image", "cta"] as Block["type"][]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => addBlock(type)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                {BLOCK_LABELS[type]}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {isSubmitting ? "Saving…" : isEdit ? "Save Changes" : "Create Page"}
          </button>
          <Link href="/admin/pages">
            <button
              type="button"
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}
