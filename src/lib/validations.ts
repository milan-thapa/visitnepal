import { z } from "zod";

// Destination validation schema
export const destinationSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be less than 100 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters").max(100, "Slug must be less than 100 characters").regex(/^[a-z0-9-]+$/, "Slug must only contain lowercase letters, numbers, and hyphens"),
  shortDesc: z.string().min(10, "Short description must be at least 10 characters").max(200, "Short description must be less than 200 characters"),
  content: z.any().refine((val) => val && typeof val === 'object', "Content is required"),
  region: z.enum(["HILLS", "HIMALAYA", "TERAI"], {
    message: "Region must be one of: HILLS, HIMALAYA, TERAI",
  }),
  coverImageUrl: z.string().url("Cover image URL must be a valid URL"),
  coverImagePublicId: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  altitude: z.string().optional(),
  bestSeason: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  ogImageUrl: z.string().url().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PENDING", "PUBLISHED", "SCHEDULED", "ARCHIVED"], {
    message: "Status must be one of: DRAFT, PENDING, PUBLISHED, SCHEDULED, ARCHIVED",
  }),
  publishAt: z.coerce.date().optional(),
});

export type DestinationFormData = z.infer<typeof destinationSchema>;

// Activity validation schema
export const activitySchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be less than 100 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters").max(100, "Slug must be less than 100 characters").regex(/^[a-z0-9-]+$/, "Slug must only contain lowercase letters, numbers, and hyphens"),
  description: z.any().refine((val) => val && typeof val === 'object', "Description is required"),
  difficulty: z.enum(["Easy", "Moderate", "Hard"]).optional(),
  durationDays: z.number().int().positive("Duration must be a positive number").optional(),
  priceMin: z.number().positive("Minimum price must be a positive number").optional(),
  priceMax: z.number().positive("Maximum price must be a positive number").optional(),
  coverImageUrl: z.string().url("Cover image URL must be a valid URL"),
  status: z.enum(["DRAFT", "PENDING", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
}).refine(
  (data) => {
    if (data.priceMin !== undefined && data.priceMax !== undefined) {
      return data.priceMax >= data.priceMin;
    }
    return true;
  },
  { message: "Maximum price must be greater than or equal to minimum price", path: ["priceMax"] }
);

export type ActivityFormData = z.infer<typeof activitySchema>;

// Event validation schema
export const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be less than 100 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  recurringYearly: z.boolean().default(false),
  destinationId: z.string().optional(),
  coverImageUrl: z.string().url("Image URL must be a valid URL").optional().or(z.literal("")),
  location: z.string().optional(),
}).refine(
  (data) => data.endDate >= data.startDate,
  { message: "End date must be on or after start date", path: ["endDate"] }
);

export type EventFormData = z.infer<typeof eventSchema>;

// Story validation schema
export const storySchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be less than 100 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters").max(100, "Slug must be less than 100 characters").regex(/^[a-z0-9-]+$/, "Slug must only contain lowercase letters, numbers, and hyphens"),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters").max(200, "Excerpt must be less than 200 characters"),
  content: z.any().refine((val) => val && typeof val === 'object', "Content is required"),
  coverImage: z.string().url("Cover image URL must be a valid URL"),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["DRAFT", "PENDING", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  publishAt: z.coerce.date().optional(),
});

export type StoryFormData = z.infer<typeof storySchema>;

// User validation schema
export const userSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().email("Invalid email address"),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR", "VIEWER"]),
  image: z.string().url().optional(),
});

export type UserFormData = z.infer<typeof userSchema>;

// Helper function to validate form data
export function validateForm<T extends z.ZodType>(schema: T, data: unknown): {
  success: true;
  data: z.infer<T>;
} | {
  success: false;
  errors: Record<string, string>;
} {
  const result = schema.safeParse(data);
  
  if (result.success) {
    return { success: true, data: result.data };
  }
  
  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    errors[path] = issue.message;
  });
  
  return { success: false, errors };
}
