import { z } from "zod";
import { provinces } from "@/lib/i18n/config";

/** Error messages are dictionary keys (forms.errors.*) so they can be translated on the client. */
const req = (max: number) => z.string().trim().min(1, "required").max(max, "tooLong");

// North American numbers: 10 digits, optional leading 1 / +1
export const phoneSchema = z
  .string()
  .trim()
  .min(1, "required")
  .refine((v) => /^\+?1?\D*\d{3}\D*\d{3}\D*\d{4}\D*$/.test(v) && v.replace(/\D/g, "").length <= 11, "phone");

export const emailSchema = z.string().trim().min(1, "required").max(254, "tooLong").email("email");

export const insuranceTypes = [
  "life-insurance", "critical-illness-insurance", "disability-insurance", "health-dental-insurance",
  "travel-insurance", "visitors-to-canada-insurance", "super-visa-insurance", "other",
] as const;

const base = {
  firstName: req(60),
  lastName: req(60),
  phone: phoneSchema,
  email: emailSchema,
  province: z.enum([...provinces, "OTHER"], { message: "required" }),
  preferredLanguage: z.enum(["en", "ru", "he"]),
  contactMethod: z.enum(["phone", "email", "text", "any"]),
  message: z.string().trim().max(1500, "tooLong").optional().default(""),
  consent: z.literal(true, { message: "consent" }),
  locale: z.enum(["en", "ru", "he"]),
  website: z.string().max(0).optional().default(""), // honeypot — must stay empty
  turnstileToken: z.string().optional().nullable(),
};

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date");

export const quoteSchema = z.object({
  ...base,
  source: z.literal("quote"),
  insuranceType: z.enum(insuranceTypes, { message: "required" }),
  calculator: z
    .object({ age: z.number(), income: z.number(), mortgage: z.number(), debts: z.number(), dependants: z.number(), existing: z.number(), years: z.number(), estimate: z.number() })
    .partial()
    .optional(),
});

export const travelSchema = z
  .object({
    ...base,
    source: z.enum(["travel", "visitors", "super_visa"]),
    travellers: z.coerce.number({ message: "number" }).int("number").min(1, "number").max(12, "number"),
    ages: z.string().trim().min(1, "required").max(60, "tooLong").regex(/^[\d\s,;]+$/, "number"),
    startDate: isoDate,
    endDate: isoDate.optional().or(z.literal("")),
    destination: z.string().trim().max(100, "tooLong").optional().default(""),
    tripType: z.enum(["single", "multi", "unsure"]).optional(),
    coverageAmount: z.string().trim().max(40, "tooLong").optional().default(""),
    superVisaStatus: z.enum(["planning", "applied", "approved", "extension"]).optional(),
    paymentPreference: z.enum(["full", "monthly", "unsure"]).optional(),
  })
  .refine((d) => !d.endDate || d.endDate > d.startDate, { message: "dateOrder", path: ["endDate"] });

export const contactSchema = z.object({
  firstName: req(60),
  lastName: req(60),
  phone: phoneSchema,
  email: emailSchema,
  message: req(1500),
  consent: z.literal(true, { message: "consent" }),
  locale: z.enum(["en", "ru", "he"]),
  website: z.string().max(0).optional().default(""),
  turnstileToken: z.string().optional().nullable(),
});

export const bookingSchema = z.object({
  firstName: req(60),
  lastName: req(60),
  phone: phoneSchema,
  email: emailSchema,
  insuranceType: z.enum(insuranceTypes, { message: "required" }),
  language: z.enum(["en", "ru", "he"]),
  format: z.enum(["phone", "video", "in_person"]),
  startsAt: z.string().datetime({ offset: true, message: "date" }),
  timezone: z.string().min(1).max(64),
  message: z.string().trim().max(1000, "tooLong").optional().default(""),
  consent: z.literal(true, { message: "consent" }),
  locale: z.enum(["en", "ru", "he"]),
  website: z.string().max(0).optional().default(""),
  turnstileToken: z.string().optional().nullable(),
});

export type FieldErrors = Record<string, string>;

export function flattenErrors(err: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? "_");
    if (!out[k]) out[k] = issue.message in ERROR_KEYS ? issue.message : "required";
  }
  return out;
}
const ERROR_KEYS = { required: 1, email: 1, phone: 1, consent: 1, tooLong: 1, date: 1, dateOrder: 1, number: 1 };
