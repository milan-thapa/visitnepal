"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, Trash2, Image as ImageIcon, X, Loader2, Copy, Check, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface MediaAsset {
  id: string;
  publicId: string;
  url: string;
  width: number | null;
  height: number | null;
  altText: string | null;
  createdAt: Date;
}

export default function MediaLibraryClient({ initialAssets }: { initialAssets: MediaAsset[] }) {
  const [assets, setAssets] = useState<MediaAsset[]>(initialAssets);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredAssets = assets.filter((a) =>
    !searchQuery || (a.altText || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.publicId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const uploadFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File must be under 10 MB");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "visit-nepal/media");

    try {
      const res = await fetch("/api/admin/cloudinary/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      // Save to DB
      const saveRes = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          publicId: data.public_id,
          url: data.secure_url,
          width: data.width,
          height: data.height,
          altText: file.name.replace(/\.[^/.]+$/, ""),
        }),
      });
      const saved = await saveRes.json();
      if (saveRes.ok) {
        setAssets((prev) => [saved, ...prev]);
        toast.success("Image uploaded successfully");
      } else {
        // Upload succeeded but DB save failed — still show the image
        setAssets((prev) => [{
          id: data.public_id,
          publicId: data.public_id,
          url: data.secure_url,
          width: data.width,
          height: data.height,
          altText: file.name.replace(/\.[^/.]+$/, ""),
          createdAt: new Date(),
        }, ...prev]);
        toast.success("Image uploaded");
      }
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    }
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    for (const file of files) await uploadFile(file);
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (!files.length) return;
    setUploading(true);
    for (const file of files) await uploadFile(file);
    setUploading(false);
  };

  const handleDelete = async (asset: MediaAsset) => {
    if (!confirm(`Delete "${asset.altText || asset.publicId}"? This cannot be undone.`)) return;
    setDeletingId(asset.id);
    try {
      // Delete from Cloudinary
      await fetch("/api/admin/cloudinary/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publicId: asset.publicId }),
      });
      // Delete from DB
      await fetch(`/api/admin/media/${asset.id}`, { method: "DELETE" });
      setAssets((prev) => prev.filter((a) => a.id !== asset.id));
      if (selectedAsset?.id === asset.id) setSelectedAsset(null);
      toast.success("Image deleted");
    } catch {
      toast.error("Failed to delete image");
    } finally {
      setDeletingId(null);
    }
  };

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast.success("URL copied to clipboard");
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 sm:p-6 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-sm text-gray-500">{filteredAssets.length} item{filteredAssets.length !== 1 ? "s" : ""}</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-black hover:bg-gray-800 text-white"
          >
            {uploading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
            {uploading ? "Uploading…" : "Upload Images"}
          </Button>
        </div>
      </div>

      {/* Drop Zone + Grid */}
      <div
        className={`p-4 transition-colors ${isDragging ? "bg-blue-50" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        {isDragging && (
          <div className="border-2 border-dashed border-blue-400 rounded-xl p-12 text-center mb-4">
            <Upload className="h-10 w-10 text-blue-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-blue-600">Drop images here to upload</p>
          </div>
        )}

        {filteredAssets.length === 0 ? (
          <div
            className="border-2 border-dashed border-gray-200 rounded-xl p-16 text-center cursor-pointer hover:border-gray-300 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              {searchQuery ? "No matching images" : "No images uploaded yet"}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              {searchQuery ? "Try a different search term" : "Click or drag & drop images to upload"}
            </p>
            {!searchQuery && (
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Upload Your First Image
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => setSelectedAsset(asset.id === selectedAsset?.id ? null : asset)}
                className={`group relative aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                  selectedAsset?.id === asset.id
                    ? "border-blue-500 ring-2 ring-blue-500/30"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.url}
                  alt={asset.altText || "Media asset"}
                  className="w-full h-full object-cover"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); copyUrl(asset.url, asset.id); }}
                      className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors"
                      title="Copy URL"
                    >
                      {copiedId === asset.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(asset); }}
                      disabled={deletingId === asset.id}
                      className="p-1.5 bg-red-500/80 hover:bg-red-600 rounded-lg text-white transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      {deletingId === asset.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                  <p className="text-white text-xs truncate font-medium">{asset.altText || asset.publicId}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selected asset detail panel */}
      {selectedAsset && (
        <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedAsset.url}
              alt={selectedAsset.altText || ""}
              className="w-20 h-20 object-cover rounded-lg border border-gray-200 flex-shrink-0"
            />
            <div className="flex-1 min-w-0 space-y-2">
              <p className="text-sm font-semibold text-gray-900 truncate">{selectedAsset.altText || "Untitled"}</p>
              <p className="text-xs text-gray-500 font-mono truncate">{selectedAsset.publicId}</p>
              {selectedAsset.width && selectedAsset.height && (
                <p className="text-xs text-gray-500">{selectedAsset.width} × {selectedAsset.height}px</p>
              )}
              <p className="text-xs text-gray-500">
                {new Date(selectedAsset.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <code className="text-xs bg-gray-100 border border-gray-200 rounded px-2 py-1 flex-1 truncate text-gray-700">
                  {selectedAsset.url}
                </code>
                <Button
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  onClick={() => copyUrl(selectedAsset.url, selectedAsset.id)}
                >
                  {copiedId === selectedAsset.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>
            <button onClick={() => setSelectedAsset(null)} className="p-1 hover:bg-gray-200 rounded-lg text-gray-500 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Drag hint */}
      {!isDragging && assets.length > 0 && (
        <div className="px-4 pb-4 text-center">
          <p className="text-xs text-gray-400">Drag & drop images anywhere on this panel to upload</p>
        </div>
      )}
    </div>
  );
}
