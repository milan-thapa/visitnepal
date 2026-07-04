"use client";

import Image from "next/image";
import { Calendar, Clock, Users, Share2 } from "lucide-react";

interface EventDetailContentProps {
  event: {
    title: string;
    description: string;
    startDate: Date | string;
    endDate: Date | string;
    recurringYearly: boolean;
    coverImageUrl?: string | null;
  };
}

export default function EventDetailContent({ event }: EventDetailContentProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-[300px] md:h-[400px]">
        {event.coverImageUrl ? (
          <img
            src={event.coverImageUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-red-600 to-gray-900">
            <div className="absolute inset-0 flex items-center justify-center">
              <Calendar className="h-24 w-24 text-white/20" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-6 py-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              {event.title}
            </h1>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4">
          <button className="bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white p-2 rounded-full transition-all duration-300">
            <Share2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-red-600" />
                <div>
                  <div className="text-xs text-gray-500">Start Date</div>
                  <div className="font-semibold text-sm">
                    {new Date(event.startDate).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-red-600" />
                <div>
                  <div className="text-xs text-gray-500">End Date</div>
                  <div className="font-semibold text-sm">
                    {new Date(event.endDate).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-red-600" />
                <div>
                  <div className="text-xs text-gray-500">Recurring</div>
                  <div className="font-semibold text-sm">
                    {event.recurringYearly ? "Yearly" : "One-time"}
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="mb-4 text-gray-700 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* Register CTA */}
              <div className="bg-gray-900 rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-2">Join This Event</h3>
                <p className="text-sm text-gray-300 mb-4">
                  Don't miss this amazing experience
                </p>
                <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-colors">
                  Register Now
                </button>
              </div>

              {/* Event Info */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Event Information</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-gray-500 mb-1">Start Date</div>
                    <div className="font-medium">
                      {new Date(event.startDate).toLocaleDateString('en-US', { 
                        weekday: 'long',
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 mb-1">End Date</div>
                    <div className="font-medium">
                      {new Date(event.endDate).toLocaleDateString('en-US', { 
                        weekday: 'long',
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
