import { NextResponse } from "next/server";
import { staffOrNull } from "@/lib/admin-auth";
import { decrypt } from "@/lib/crypto";
import { audit } from "@/lib/audit";

export const dynamic = "force-dynamic";

const csvCell = (v: unknown) => {
  let s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // prevent CSV/Excel formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

/** CSV export of leads (UTF-8 with BOM so Excel shows Cyrillic/Hebrew correctly). Admin role required. */
export async function GET(req: Request) {
  const ctx = await staffOrNull("admin");
  if (!ctx) return new NextResponse("Forbidden", { status: 403 });
  const url = new URL(req.url);
  const status = url.searchParams.get("status");
  const from = url.searchParams.get("from");
  const to = url.searchParams.get("to");
  const includeMessages = url.searchParams.get("messages") === "1";
  let q = ctx.db.from("leads").select("*").order("created_at", { ascending: false }).limit(10000);
  if (status) q = q.eq("status", status);
  if (from) q = q.gte("created_at", from);
  if (to) q = q.lte("created_at", to + "T23:59:59");
  const { data, error } = await q;
  if (error) return new NextResponse("Error", { status: 500 });
  const cols = ["created_at", "status", "source", "first_name", "last_name", "email", "phone", "province", "insurance_type", "preferred_language", "contact_method", "details", ...(includeMessages ? ["message"] : [])];
  const lines = [cols.join(",")];
  for (const r of data ?? []) {
    lines.push(cols.map((c) => csvCell(c === "message" ? decrypt(r.message_enc) : (r as Record<string, unknown>)[c])).join(","));
  }
  await audit("export_leads", "leads", undefined, { rows: data?.length ?? 0, status, from, to, includeMessages });
  return new NextResponse("﻿" + lines.join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
