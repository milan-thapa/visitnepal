"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import Image from "next/image";

export interface CloudinaryUploadResponse {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  bytes: number;
  url: string;
}

async function uploadFile(file: File, folder: string): Promise<CloudinaryUploadResponse> {
  if (!file.type.startsWith("image/")) throw new Error("Only image files are allowed");
  if (file.size > 10 * 1024 * 1024) throw new Error("File must be under 10 MB");

  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);

  const res = await fetch("/api/admin/cloudinary/upload", { method: "POST", body });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Upload failed");
  return data;
}

// ─── Main ImageUpload (landscape / cover image) ───────────────────────────

interface ImageUploadProps {
  onUpload: (result: CloudinaryUploadResponse) => void;
  onRemove?: () => void;
  currentImage?: string;
  folder?: string;
  accept?: string;
  maxSize?: number;
  className?: string;
}

export default function ImageUpload({
  onUpload,
  onRemove,
  currentImage,
  folder = "visit-nepal",
  className = "",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(currentImage ?? null);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Keep preview in sync when parent passes a new currentImage
  useEffect(() => {
    setPreview(currentImage ?? null);
  }, [currentImage]);

  const handle = async (file: File) => {
    setError(null);
    // Optimistic preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    try {
      setUploading(true);
      const result = await uploadFile(file, folder);
      onUpload(result);
    } catch (err: any) {
      setError(err.message ?? "Upload failed");
      setPreview(currentImage ?? null);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setError(null);
    if (fileRef.current) fileRef.current.value = "";
    onRemove?.();
  };

  return (
    <div className={`relative ${className}`}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={uploading}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handle(f); }}
      />

      {preview ? (
        <div className="relative group aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
          {preview.startsWith("data:") ? (
            <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
          ) : (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          )}
          {uploading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Loader2 className="h-7 w-7 text-white animate-spin" />
            </div>
          )}
          {!uploading && (
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
              aria-label="Remove image"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) handle(f);
          }}
          disabled={uploading}
          className={`w-full aspect-video border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 transition-colors disabled:opacity-50 ${
            isDragging ? "border-blue-400 bg-blue-50" : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/40"
          }`}
        >
          {uploading ? (
            <Loader2 className="h-7 w-7 text-gray-400 animate-spin" />
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Upload className="h-5 w-5 text-gray-400" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Click to upload or drag & drop</p>
                <p className="text-xs text-gray-400 mt-0.5">PNG, JPG, WEBP — up to 10 MB</p>
              </div>
            </>
          )}
        </button>
      )}

      {error && (
        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <X className="h-3 w-3" />{error}
        </p>
      )}
    </div>
  );
}

// ─── Small square variant (avatar / thumbnail) ────────────────────────────

interface ImageUploadSmallProps {
  onUpload: (result: CloudinaryUploadResponse) => void;
  onRemove?: () => void;
  currentImage?: string;
  folder?: string;
  size?: number;
  className?: string;
}

export function ImageUploadSmall({
  onUpload,
  onRemove,
  currentImage,
  folder = "visit-nepal",
  size = 100,
  className = "",
}: ImageUploadSmallProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(currentImage ?? null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreview(currentImage ?? null);
  }, [currentImage]);

  const handle = async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) { setError("Images only"); return; }
    if (file.size > 10 * 1024 * 1024) { setError("Max 10 MB"); return; }

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    try {
      setUploading(true);
      const result = await uploadFile(file, folder);
      onUpload(result);
    } catch (err: any) {
      setError(err.message ?? "Upload failed");
      setPreview(currentImage ?? null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={uploading}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handle(f); }}
      />
      {preview ? (
        <div className="relative group w-full h-full rounded-xl overflow-hidden border border-gray-200">
          {preview.startsWith("data:") ? (
            <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
          ) : (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          )}
          {uploading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Loader2 className="h-5 w-5 text-white animate-spin" />
            </div>
          )}
          {!uploading && (
            <button
              type="button"
              onClick={() => { setPreview(null); if (fileRef.current) fileRef.current.value = ""; onRemove?.(); }}
              className="absolute top-1 right-1 p-1.5 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 rounded-full shadow-sm border border-gray-200 transition-all opacity-0 group-hover:opacity-100"
              title="Remove image"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="w-full h-full rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50/40 flex items-center justify-center transition-colors disabled:opacity-50"
        >
          {uploading ? <Loader2 className="h-5 w-5 text-gray-400 animate-spin" /> : <Upload className="h-5 w-5 text-gray-400" />}
        </button>
      )}
      {error && <p className="absolute -bottom-5 left-0 text-[10px] text-red-600 whitespace-nowrap">{error}</p>}
    </div>
  );
}
