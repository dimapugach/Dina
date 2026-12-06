import { NextResponse } from "next/server";
import { quoteSchema, travelSchema, flattenErrors } from "@/lib/validation";
import { createLead } from "@/lib/leads";
import { fail, guardPublicPost, readJson } from "@/lib/api";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail("validation", 400);
  const isTravel = ["travel", "visitors", "super_visa"].includes(String(body.source));
  const parsed = isTravel ? travelSchema.safeParse(body) : quoteSchema.safeParse(body);
  if (!parsed.success) return fail("validation", 422, flattenErrors(parsed.error));
  const blocked = await guardPublicPost("lead", parsed.data);
  if (blocked) return blocked;

  const d = parsed.data;
  const typeBySource = { travel: "travel-insurance", visitors: "visitors-to-canada-insurance", super_visa: "super-visa-insurance" } as const;
  let details: Record<string, unknown> = {};
  let insuranceType: string;
  if ("travellers" in d) {
    details = { travellers: d.travellers, ages: d.ages, startDate: d.startDate, endDate: d.endDate || null, destination: d.destination, tripType: d.tripType, coverageAmount: d.coverageAmount, superVisaStatus: d.superVisaStatus, paymentPreference: d.paymentPreference };
    insuranceType = typeBySource[d.source];
  } else {
    details = d.calculator ? { calculator: d.calculator } : {};
    insuranceType = d.insuranceType;
  }
  try {
    const r = await createLead({
      source: d.source, firstName: d.firstName, lastName: d.lastName, email: d.email, phone: d.phone, province: d.province,
      insuranceType, preferredLanguage: d.preferredLanguage, contactMethod: d.contactMethod, message: d.message, details, locale: d.locale,
    });
    return NextResponse.json({ ok: true, emailed: r.clientEmailed });
  } catch (e) {
    console.error("lead error", (e as Error).message);
    return fail("serverError", 500);
  }
}
