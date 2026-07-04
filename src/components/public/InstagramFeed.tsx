"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

/**
 * InstagramFeed — replaced fake hardcoded Unsplash posts with a genuine CTA.
 *
 * To integrate the real Instagram Basic Display API:
 * 1. Create a Facebook Developer App at developers.facebook.com
 * 2. Add the Instagram Basic Display product
 * 3. Add INSTAGRAM_ACCESS_TOKEN to .env
 * 4. Fetch https://graph.instagram.com/me/media?fields=id,media_url,permalink,thumbnail_url,caption&access_token=TOKEN
 * 5. Pass the media array as a prop from a Server Component wrapper
 */

interface InstagramFeedProps {
  /** Optional: Instagram profile URL — falls back to a placeholder */
  profileUrl?: string;
  /** Optional: Instagram handle, e.g. "visitnepal" */
  handle?: string;
}

export default function InstagramFeed({
  profileUrl = "https://instagram.com/visitnepal",
  handle = "visitnepal",
}: InstagramFeedProps) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-6"
        >
          {/* Hashtag heading */}
          <div>
            <h2 className="text-4xl md:text-5xl font-script text-gray-900 mb-2">
              #LifetimeExperiences
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto" />
          </div>

          <p className="text-gray-600 max-w-md text-sm sm:text-base">
            Share your Nepal adventure and tag us to be featured on our page.
          </p>

          {/* CTA */}
          <Link
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-700 transition-colors shadow-md hover:shadow-lg"
          >
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
            Follow @{handle} on Instagram
          </Link>

          <p className="text-xs text-gray-400">
            Tag <span className="font-medium text-gray-500">#{handle}</span> to share your story
          </p>
        </motion.div>
      </div>
    </section>
  );
}
