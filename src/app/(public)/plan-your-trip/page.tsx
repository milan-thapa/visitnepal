import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Calendar, MapPin, DollarSign, Plane, CheckCircle } from "lucide-react";

export const revalidate = 3600 // Revalidate every hour


export default async function PlanYourTripPage() {
  const page = await prisma.page.findUnique({
    where: { slug: "plan-your-trip" },
  });

  if (!page) {
    notFound();
  }

  const tripInfo = page.blocks && typeof page.blocks === 'object' ? page.blocks as any : {};

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-16 lg:py-20">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {page.title}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            {tripInfo.subtitle || "Everything you need to know to plan your perfect Nepal adventure"}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Best Time to Visit */}
            {tripInfo.bestTimeToVisit && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-red-600" />
                  Best Time to Visit
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tripInfo.bestTimeToVisit.map((season: any, index: number) => (
                    <div key={index} className={`${season.color}-50 border-l-4 border-${season.color}-500 p-6 rounded-r-lg`}>
                      <h3 className={`font-bold ${season.color}-800 mb-2`}>{season.title}</h3>
                      <p className="text-gray-700">{season.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Visa Information */}
            {tripInfo.visaInfo && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <Plane className="h-8 w-8 text-red-600" />
                  Visa Information
                </h2>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4">{tripInfo.visaInfo.title}</h3>
                  <ul className="space-y-3 text-gray-700">
                    {tripInfo.visaInfo.items?.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Budget Planning */}
            {tripInfo.budgetPlanning && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <DollarSign className="h-8 w-8 text-red-600" />
                  Budget Planning
                </h2>
                <div className="space-y-4">
                  {tripInfo.budgetPlanning.map((budget: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold">{budget.title}</h3>
                        <span className={`${budget.color}-600 font-bold`}>{budget.cost}</span>
                      </div>
                      <p className="text-sm text-gray-600">{budget.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* Quick Tips */}
              {tripInfo.quickTips && (
                <div className="bg-gray-900 rounded-xl p-6 text-white">
                  <h3 className="font-semibold mb-4">Quick Tips</h3>
                  <ul className="space-y-3 text-sm">
                    {tripInfo.quickTips.map((tip: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-red-400">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Essential Items */}
              {tripInfo.essentialItems && (
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Essential Items
                  </h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    {tripInfo.essentialItems.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-red-600">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
