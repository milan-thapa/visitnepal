"use client";

import { ReactNode } from "react";
import { Plus, ArrowRight, RefreshCw, FileText, Inbox, MapPin, Calendar, BookOpen, Users, Search } from "lucide-react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  type?: "default" | "search" | "error";
}

const icons = {
  default: <Inbox className="w-16 h-16 text-gray-300" />,
  search: <Search className="w-16 h-16 text-gray-300" />,
  error: <RefreshCw className="w-16 h-16 text-gray-300" />,
};

export default function EmptyState({ 
  icon, 
  title, 
  description, 
  action, 
  secondaryAction,
  type = "default" 
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      <div className="mb-6">
        {icon || icons[type]}
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
        {title}
      </h3>
      
      <p className="text-gray-500 text-center max-w-md mb-8">
        {description}
      </p>
      
      <div className="flex items-center gap-3">
        {action && (
          <button
            onClick={action.onClick}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20"
          >
            {action.icon || <Plus className="w-4 h-4" />}
            {action.label}
          </button>
        )}
        
        {secondaryAction && (
          <button
            onClick={secondaryAction.onClick}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            {secondaryAction.label}
          </button>
        )}
      </div>
    </div>
  );
}

// Pre-configured empty states
export function EmptyDestinations({ onAdd }: { onAdd: () => void }) {
  return (
    <EmptyState
      icon={<MapPin className="w-16 h-16 text-gray-300" />}
      title="No destinations yet"
      description="Get started by adding your first destination to showcase Nepal's beautiful places."
      action={{
        label: "Add Destination",
        onClick: onAdd,
        icon: <Plus className="w-4 h-4" />,
      }}
    />
  );
}

export function EmptyActivities({ onAdd }: { onAdd: () => void }) {
  return (
    <EmptyState
      icon={<Calendar className="w-16 h-16 text-gray-300" />}
      title="No activities yet"
      description="Add exciting activities and experiences for visitors to enjoy."
      action={{
        label: "Add Activity",
        onClick: onAdd,
        icon: <Plus className="w-4 h-4" />,
      }}
    />
  );
}

export function EmptyStories({ onAdd }: { onAdd: () => void }) {
  return (
    <EmptyState
      icon={<BookOpen className="w-16 h-16 text-gray-300" />}
      title="No stories yet"
      description="Share your travel experiences and stories with the world."
      action={{
        label: "Write Story",
        onClick: onAdd,
        icon: <Plus className="w-4 h-4" />,
      }}
    />
  );
}

export function EmptySearchResults({ onClear }: { onClear: () => void }) {
  return (
    <EmptyState
      type="search"
      title="No results found"
      description="We couldn't find anything matching your search. Try different keywords."
      secondaryAction={{
        label: "Clear search",
        onClick: onClear,
      }}
    />
  );
}

export function EmptyError({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      type="error"
      title="Something went wrong"
      description="We encountered an error while loading the data. Please try again."
      action={{
        label: "Try Again",
        onClick: onRetry,
        icon: <RefreshCw className="w-4 h-4" />,
      }}
    />
  );
}
