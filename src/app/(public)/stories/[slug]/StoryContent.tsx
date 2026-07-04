"use client";

import { ArrowLeft, Calendar, User, Tag, Clock, Share2, Bookmark } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface StoryContentProps {
  story: {
    title: string;
    excerpt: string;
    content: any;
    coverImage: string;
    category: string;
    createdAt: Date;
  };
}

export default function StoryContent({ story }: StoryContentProps) {
  const content = story.content || {};

  const calculateReadTime = (text: string) => {
    const wordsPerMinute = 200;
    const words = text.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  const readTime = content.body ? calculateReadTime(content.body) : 5;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3 sm:mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-xs sm:text-sm font-medium">Back to Stories</span>
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <span className="px-2.5 sm:px-3 py-1 bg-gray-900 text-white text-[10px] sm:text-xs font-semibold rounded-full uppercase tracking-wide">
              {story.category}
            </span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">{story.title}</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl">
            {story.excerpt}
          </p>
        </div>
      </div>

      {/* Article Meta Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-[10px] sm:text-xs">{new Date(story.createdAt).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-[10px] sm:text-xs">{readTime} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-[10px] sm:text-xs">{story.category}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors" title="Share">
                <Share2 className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
              </button>
              <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors" title="Save">
                <Bookmark className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-sm sm:prose-lg max-w-none">
            {/* Cover Image in body */}
            {story.coverImage && (
              <div className="relative w-full h-[250px] sm:h-[350px] bg-gray-100 rounded-xl overflow-hidden mb-6 sm:mb-8">
                <Image
                  src={story.coverImage}
                  alt={story.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}
            
            {typeof content === 'object' && content !== null && 'html' in content ? (
              <div 
                className="text-gray-700 leading-relaxed text-lg"
                dangerouslySetInnerHTML={{ __html: content.html as string }}
              />
            ) : content.body && (
              <div className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
                {content.body}
              </div>
            )}
          </article>

          {/* Author Section */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Visit Nepal Team</h3>
                <p className="text-sm text-gray-600">Travel experts sharing Nepal's stories</p>
              </div>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Share this story</h3>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Facebook
              </button>
              <button className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors text-sm font-medium">
                Twitter
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
