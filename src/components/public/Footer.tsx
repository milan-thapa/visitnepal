"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface FooterLink {
  name: string;
  href: string;
}

interface SiteSettings {
  siteName?: string | null;
  socialLinks?: {
    facebook?: string | null;
    twitter?: string | null;
    instagram?: string | null;
    youtube?: string | null;
  } | null;
  footerLinks?: {
    findUsOn?: FooterLink[];
    visitNepal?: FooterLink[];
  } | null;
  footerCopyright?: string | null;
}

interface FooterProps {
  siteSettings: SiteSettings | null;
}

// Build social links from siteSettings.socialLinks when available,
// otherwise fall back to footerLinks.findUsOn, otherwise empty.
function buildSocialLinks(siteSettings: SiteSettings | null): FooterLink[] {
  const social = siteSettings?.socialLinks;
  if (social) {
    const links: FooterLink[] = [];
    if (social.facebook) links.push({ name: "Facebook", href: social.facebook });
    if (social.twitter) links.push({ name: "Twitter / X", href: social.twitter });
    if (social.instagram) links.push({ name: "Instagram", href: social.instagram });
    if (social.youtube) links.push({ name: "YouTube", href: social.youtube });
    if (links.length > 0) return links;
  }
  // Fall back to footerLinks.findUsOn if present
  return siteSettings?.footerLinks?.findUsOn ?? [];
}

// Only include links that actually exist as routes in the app
const SITE_LINKS: FooterLink[] = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Destinations", href: "/destinations" },
  { name: "Activities", href: "/activities" },
  { name: "Events & Festivals", href: "/events" },
  { name: "Plan Your Trip", href: "/plan-your-trip" },
];

export default function Footer({ siteSettings }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const socialLinks = buildSocialLinks(siteSettings);
  const siteLinks: FooterLink[] = siteSettings?.footerLinks?.visitNepal ?? SITE_LINKS;

  return (
    <footer className="bg-white text-gray-900 relative overflow-hidden" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12">

          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Link href="/" className="inline-block mb-2 group" aria-label="Visit Nepal — go to homepage">
              <span className="text-4xl sm:text-5xl md:text-6xl font-script text-black group-hover:text-gray-700 transition-colors">
                {siteSettings?.siteName ?? "Nepal"}
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Natural beauty. Rich heritage.<br />
              Lifetime experiences.
            </p>
          </motion.div>

          {/* Social / Find Us On */}
          {socialLinks.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 sm:mb-4">
                Find Us On
              </h3>
              <ul className="space-y-1.5 sm:space-y-2">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-gray-600 hover:text-black transition-colors inline-flex items-center gap-2 group"
                    >
                      {link.name}
                      <ArrowRight
                        className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Site Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 sm:mb-4">
              Explore
            </h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-600 hover:text-black transition-colors inline-flex items-center gap-2 group"
                  >
                    {link.name}
                    <ArrowRight
                      className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 text-center text-xs sm:text-sm text-gray-500"
        >
          <p>{siteSettings?.footerCopyright || `© ${currentYear} Visit Nepal. All rights reserved.`}</p>
        </motion.div>
      </div>

      {/* Decorative mountain silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16" aria-hidden="true">
        <svg
          viewBox="0 0 1440 100"
          className="w-full h-full"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,50 Q360,20 720,50 T1440,50 L1440,100 L0,100 Z" fill="#000000" opacity="0.9" />
          <path d="M0,60 Q360,30 720,60 T1440,60 L1440,100 L0,100 Z" fill="#000000" opacity="0.6" />
        </svg>
      </div>
    </footer>
  );
}
