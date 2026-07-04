// Cloudinary configuration
export const cloudinaryConfig = {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME,
};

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

/**
 * Upload an image via the secure server-side API route.
 * Call this from client components.
 */
export async function uploadViaApi(
  file: File,
  folder: string = "visit-nepal/general"
): Promise<CloudinaryUploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const response = await fetch("/api/admin/cloudinary/upload", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Upload failed");
  }

  return response.json();
}

/**
 * Delete an image via the secure server-side API route.
 */
export async function deleteFromCloudinary(publicId: string): Promise<void> {
  const response = await fetch("/api/admin/cloudinary/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ publicId }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Delete failed");
  }
}

/**
 * Get optimized image URL from a Cloudinary public ID.
 */
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: "webp" | "jpg" | "png";
  } = {}
): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME;
  const { width = 800, height = 600, quality = 80, format = "webp" } = options;
  return `https://res.cloudinary.com/${cloudName}/image/upload/c_limit,w_${width},h_${height},q_${quality},f_${format}/${publicId}`;
}

/**
 * Get thumbnail URL for a Cloudinary public ID.
 */
export function getThumbnailUrl(publicId: string, size = 200): string {
  return getOptimizedImageUrl(publicId, { width: size, height: size, quality: 70 });
}
