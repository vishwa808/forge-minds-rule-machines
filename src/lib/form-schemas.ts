import { z } from "zod";

/**
 * Shared, client-safe form schemas. The same schemas run client-side for
 * instant feedback and server-side inside the submit server functions —
 * the server is the source of truth.
 */

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email must be under 255 characters."),
  phone: z
    .string()
    .trim()
    .max(20, "Phone must be under 20 characters.")
    .regex(/^[+\d()\-\s]*$/, "Phone can only contain digits and + ( ) - characters.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .max(120, "Company must be under 120 characters.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(120, "Subject must be under 120 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your inquiry in at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
  // Honeypot: real users never fill this. Bots do — the server rejects those.
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const applicationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email must be under 255 characters."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a phone number we can reach you on.")
    .max(20, "Phone must be under 20 characters.")
    .regex(/^[+\d()\-\s]*$/, "Phone can only contain digits and + ( ) - characters."),
  role: z
    .string()
    .trim()
    .min(2, "Please tell us which role or track you're applying for.")
    .max(120, "Role must be under 120 characters."),
  portfolioUrl: z
    .string()
    .trim()
    .url("Portfolio link must be a valid URL (starting with http:// or https://).")
    .max(300)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little about yourself (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
