import Link from "next/link";
import { Globe, FileText, Camera, Building } from "lucide-react";

const sites = [
  {
    id: 1,
    name: "Visit Nepal",
    description: "Official tourism portal",
    icon: Globe,
    href: "https://www.welcomenepal.com",
    color: "bg-navy-900",
  },
  {
    id: 2,
    name: "Nepal Now",
    description: "Travel updates & news",
    icon: FileText,
    href: "https://www.nepalnow.com",
    color: "bg-red-600",
  },
  {
    id: 3,
    name: "Tenders",
    description: "Official procurement",
    icon: Building,
    href: "https://tenders.welcomenepal.com",
    color: "bg-green-600",
  },
  {
    id: 4,
    name: "PhotoNepal",
    description: "Official photo gallery",
    icon: Camera,
    href: "https://photonepal.com",
    color: "bg-yellow-500",
  },
];

export default function OfficialWebsites() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-script text-gray-900 mb-2">
            Official Websites
          </h2>
          <div className="w-24 h-1 bg-yellow-400"></div>
        </div>

        {/* Sites Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sites.map((site) => (
            <Link
              key={site.id}
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className={`${site.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <site.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-gray-600 transition-colors">
                  {site.name}
                </h3>
                <p className="text-sm text-gray-500">{site.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
