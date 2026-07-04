import { prisma } from "@/lib/prisma";
import { Search, AlertCircle, CheckCircle, TrendingUp, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardHeader from "@/components/admin/DashboardHeader";
import Link from "next/link";

export default async function SEOManagementPage() {
  const [destinations, activities, stories] = await Promise.all([
    prisma.destination.findMany({
      select: { id: true, title: true, slug: true, metaTitle: true, metaDescription: true, status: true },
    }),
    prisma.activity.findMany({
      select: { id: true, title: true, slug: true, status: true },
    }),
    prisma.story.findMany({
      select: { id: true, title: true, slug: true, excerpt: true, status: true },
    }),
  ]);

  const destinationsWithSEO = destinations.filter(d => d.metaTitle && d.metaDescription);
  const destinationsWithoutSEO = destinations.filter(d => !d.metaTitle || !d.metaDescription);

  // Only scope SEO coverage to destinations since only they have SEO fields
  const publishedDestinations = destinations.filter(d => d.status === "PUBLISHED");
  const publishedWithSEO = publishedDestinations.filter(d => d.metaTitle && d.metaDescription);

  const publishedContent = [
    ...destinations.filter(d => d.status === "PUBLISHED"),
    ...activities.filter(a => a.status === "PUBLISHED"),
    ...stories.filter(s => s.status === "PUBLISHED"),
  ];

  const contentWithoutSEO = destinationsWithoutSEO.filter(d => d.status === "PUBLISHED");

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <DashboardHeader />
      
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">SEO Management</h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Manage search engine optimization across all content
        </p>
      </div>

      {/* SEO Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="h-4 w-4 sm:h-6 sm:w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{publishedContent.length}</p>
              <p className="text-xs sm:text-sm text-gray-500">Published Items</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-4 w-4 sm:h-6 sm:w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{publishedWithSEO.length}</p>
              <p className="text-xs sm:text-sm text-gray-500">Destinations with SEO</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-red-100 rounded-lg">
              <AlertCircle className="h-4 w-4 sm:h-6 sm:w-6 text-red-600" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{contentWithoutSEO.length}</p>
              <p className="text-xs sm:text-sm text-gray-500">Missing SEO</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-purple-100 rounded-lg">
              <Search className="h-4 w-4 sm:h-6 sm:w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">
                {publishedDestinations.length > 0
                  ? Math.round((publishedWithSEO.length / publishedDestinations.length) * 100)
                  : 0}%
              </p>
              <p className="text-xs sm:text-sm text-gray-500">Destination Coverage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Without SEO */}
      {contentWithoutSEO.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-red-900 mb-1">
                {contentWithoutSEO.length} published items need SEO optimization
              </h3>
              <p className="text-xs sm:text-sm text-red-700 mb-3">
                Add meta titles and descriptions to improve search engine visibility
              </p>
              <div className="space-y-2">
                {contentWithoutSEO.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex items-center justify-between bg-white rounded-lg p-2 sm:p-3 border border-red-200">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.slug}
                      </p>
                    </div>
                    <Link href={`/admin/destinations/${item.id}/edit`}>
                      <Button size="sm" variant="outline" className="text-xs">
                        Add SEO
                      </Button>
                    </Link>
                  </div>
                ))}
                {contentWithoutSEO.length > 5 && (
                  <p className="text-xs text-red-600 font-medium">
                    +{contentWithoutSEO.length - 5} more items need SEO
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Destinations SEO Status */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Destinations SEO</h2>
          <p className="text-sm text-gray-500 mt-1">
            {destinationsWithSEO.length} of {destinations.length} destinations have SEO metadata
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Slug</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Meta Title</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Meta Description</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {destinations.map((destination) => (
                <tr key={destination.id} className="hover:bg-gray-50">
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{destination.title}</div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden sm:table-cell">
                    <div className="text-sm text-gray-500">{destination.slug}</div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    {destination.metaTitle ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Set
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Missing
                      </span>
                    )}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden md:table-cell">
                    {destination.metaDescription ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Set
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Missing
                      </span>
                    )}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      destination.status === "PUBLISHED" ? "bg-green-100 text-green-800" :
                      destination.status === "DRAFT" ? "bg-yellow-100 text-yellow-800" :
                      "bg-gray-100 text-gray-800"
                    }`}>
                      {destination.status}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link href={`/admin/destinations/${destination.id}/edit`}>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SEO Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6">
        <h3 className="text-sm font-semibold text-blue-900 mb-3">SEO Best Practices</h3>
        <ul className="space-y-2 text-xs sm:text-sm text-blue-800">
          <li className="flex items-start gap-2">
            <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>Keep meta titles under 60 characters for optimal display</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>Write meta descriptions between 150-160 characters</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>Include relevant keywords naturally in titles and descriptions</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>Make titles and descriptions compelling to improve click-through rates</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
