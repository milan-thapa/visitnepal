import { prisma } from "@/lib/prisma";
import { Image as ImageIcon, HardDrive, Upload } from "lucide-react";
import DashboardHeader from "@/components/admin/DashboardHeader";
import MediaLibraryClient from "./MediaLibraryClient";

export default async function AdminMediaPage() {
  const mediaAssets = await prisma.mediaAsset.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  const totalAssets = await prisma.mediaAsset.count();

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <DashboardHeader />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Media Library</h1>
          <p className="text-gray-600 text-sm sm:text-base">Upload and manage images used across the site</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-blue-100 rounded-lg">
              <ImageIcon className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{totalAssets}</p>
              <p className="text-xs text-gray-500">Total Stored Assets</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-purple-100 rounded-lg">
              <HardDrive className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">Cloudinary</p>
              <p className="text-xs text-gray-500">Storage Provider</p>
            </div>
          </div>
        </div>
      </div>

      <MediaLibraryClient initialAssets={mediaAssets} />
    </div>
  );
}
