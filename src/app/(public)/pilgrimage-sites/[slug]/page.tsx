import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowLeft, Star } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function PilgrimageSitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const site = await prisma.pilgrimageSite.findUnique({
    where: { slug },
  });

  if (!site) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <img
          src={site.imageUrl}
          alt={site.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-16">
          <Link
            href="/pilgrimage-sites"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 w-fit"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Pilgrimage Sites</span>
          </Link>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            {site.name}
          </h1>
          <div className="flex items-center gap-2 text-white/90 text-lg">
            <MapPin className="h-6 w-6" />
            <span>Pilgrimage Site</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {site.name} is a sacred pilgrimage site revered by Hindus and Buddhists, offering spiritual journeys through ancient traditions.
          </p>

          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Facts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-gray-600" />
                <div>
                  <div className="text-xs text-gray-500">Location</div>
                  <div className="font-semibold text-gray-900">Nepal</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 text-gray-600 flex items-center justify-center">✨</div>
                <div>
                  <div className="text-xs text-gray-500">Type</div>
                  <div className="font-semibold text-gray-900">Pilgrimage Site</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
