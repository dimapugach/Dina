import { NextResponse } from "next/server";
import { contactSchema, flattenErrors } from "@/lib/validation";
import { createLead } from "@/lib/leads";
import { fail, guardPublicPost, readJson } from "@/lib/api";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail("validation", 400);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail("validation", 422, flattenErrors(parsed.error));
  const blocked = await guardPublicPost("contact", parsed.data);
  if (blocked) return blocked;
  const d = parsed.data;
  try {
    const r = await createLead({ source: "contact", firstName: d.firstName, lastName: d.lastName, email: d.email, phone: d.phone, message: d.message, locale: d.locale, preferredLanguage: d.locale });
    return NextResponse.json({ ok: true, emailed: r.clientEmailed });
  } catch (e) {
    console.error("contact error", (e as Error).message);
    return fail("serverError", 500);
  }
}
