import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export const revalidate = 3600 // Revalidate every hour


export default async function AboutPage() {
  const page = await prisma.page.findUnique({
    where: { slug: "about" },
  });

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700">
          {page.imageUrl && (
            <img
              src={page.imageUrl}
              alt="About Nepal"
              className="w-full h-full object-cover opacity-20"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-6 pb-16 md:pb-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-script font-bold text-white mb-4">
              {page.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {page.blocks && typeof page.blocks === 'object' && !Array.isArray(page.blocks) && (
              <div>
                {Object.entries(page.blocks).map(([key, value]: [string, any]) => (
                  <div key={key} className="mb-8">
                    {typeof value === 'string' ? (
                      <p className="text-gray-700 leading-relaxed">{value}</p>
                    ) : (
                      <div>{JSON.stringify(value)}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
