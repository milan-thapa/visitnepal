import Image from "next/image";
import Link from "next/link";
import { MapPin, Mountain, ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function MidHillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const region = await prisma.midHillRegion.findUnique({
    where: { slug },
  });

  if (!region) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <img
          src={region.imageUrl}
          alt={region.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-16">
          <Link
            href="/mid-hills"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 w-fit"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Mid Hills</span>
          </Link>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            {region.name}
          </h1>
          <div className="flex items-center gap-2 text-white/90 text-lg">
            <Mountain className="h-6 w-6" />
            <span>Mid Hill Region</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {region.description || `${region.name} is a beautiful mid-hill region of Nepal, featuring terraced fields, traditional villages, and panoramic mountain views.`}
          </p>
        </div>
      </div>
    </div>
  );
}
