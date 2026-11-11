import { z } from "zod";

export const serviceOptions = [
  "Interior Design",
  "Landscape Design",
  "Building Construction",
  "Mechanical Drawings",
  "Architectural Drawings",
  "Other / Not sure yet",
] as const;

export const budgetOptions = [
  "Prefer not to say",
  "Under 10,000",
  "10,000 - 50,000",
  "50,000 - 250,000",
  "250,000+",
] as const;

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+()\d\s.-]{6,30}$/, "Please enter a valid phone number")
    .or(z.literal("")),
  service: z.enum(serviceOptions, { message: "Please choose a service" }),
  location: z.string().trim().max(120, "Location is too long").optional().default(""),
  budget: z.enum(budgetOptions).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your project in at least 10 characters")
    .max(3000, "Description must be under 3000 characters"),
});

export type ContactValues = z.infer<typeof contactSchema>;
