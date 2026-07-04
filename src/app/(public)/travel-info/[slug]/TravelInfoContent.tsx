"use client";

import { ArrowLeft, Info, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface TravelInfoContentProps {
  travelInfo: {
    title: string;
    category: string;
    subcategory: string;
    content: any;
  };
}

export default function TravelInfoContent({ travelInfo }: TravelInfoContentProps) {
  const content = travelInfo.content || {};

  const formatKey = (key: string) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/-/g, ' ')
      .trim()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6 py-8">
          <Link
            href="/travel-info"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Back to Travel Info</span>
          </Link>
          
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-gray-200 text-gray-700 text-xs font-semibold rounded-full uppercase tracking-wide">
              {travelInfo.category.replace(/-/g, ' ')}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
              {travelInfo.subcategory.replace(/-/g, ' ')}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{travelInfo.title}</h1>
          <p className="text-gray-600">
            Essential travel information for your Nepal trip
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {content.introduction && (
            <div className="mb-10">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="h-5 w-5 text-gray-700" />
                  <h2 className="text-lg font-semibold text-gray-900">Overview</h2>
                </div>
                <p className="text-gray-700 leading-relaxed">{content.introduction}</p>
              </div>
            </div>
          )}

          <div className="space-y-6">
            {Object.entries(content).map(([key, value]) => {
              if (key === 'introduction') return null;
              
              const formattedKey = formatKey(key);

              if (typeof value !== 'object' && !Array.isArray(value)) {
                return (
                  <div key={key} className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{formattedKey}</h3>
                    <p className="text-gray-700 leading-relaxed">{String(value)}</p>
                  </div>
                );
              }

              if (Array.isArray(value)) {
                return (
                  <div key={key} className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">{formattedKey}</h3>
                    <ul className="space-y-3">
                      {value.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
