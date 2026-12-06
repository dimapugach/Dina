import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff, hasRole } from "@/lib/admin-auth";
import { decrypt } from "@/lib/crypto";
import { audit } from "@/lib/audit";
import { updateLead, deleteLead } from "../../../actions";
import { Card, PageTitle, StatusBadge, STATUS_LABELS, btnCls, btnDanger, inputCls } from "../../../ui";

export default async function Lead({ params }: PageProps<"/admin/leads/[id]">) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { db, staff } = await requireStaff("viewer");
  const { data: l } = await db.from("leads").select("*").eq("id", id).maybeSingle();
  if (!l) notFound();
  await audit("lead_view", "leads", id);
  const { data: consultations } = await db.from("consultations").select("id,starts_at,status,format").eq("lead_id", id).order("starts_at");
  const details = Object.entries((l.details ?? {}) as Record<string, unknown>).filter(([, v]) => v !== null && v !== "" && v !== undefined);
  const canEdit = hasRole(staff.role, "editor");
  const row = (k: string, v: React.ReactNode) => <div className="grid grid-cols-[150px_1fr] gap-3 py-2"><dt className="text-muted">{k}</dt><dd className="break-words">{v ?? "—"}</dd></div>;

  return (
    <>
      <Link href="/admin/leads" className="text-sm text-emerald underline">← All leads</Link>
      <PageTitle sub={<>Received {new Date(l.created_at).toLocaleString("en-CA", { timeZone: "America/Winnipeg" })} · <StatusBadge s={l.status} /></>}>{l.first_name} {l.last_name}</PageTitle>
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card title="Contact details">
            <dl className="divide-y divide-line text-sm">
              {row("Email", <a className="text-emerald underline" href={`mailto:${l.email}`}>{l.email}</a>)}
              {row("Phone", <a className="text-emerald underline" href={`tel:${l.phone}`}>{l.phone}</a>)}
              {row("Province", l.province)}
              {row("Insurance", l.insurance_type)}
              {row("Form", l.source)}
              {row("Preferred language", l.preferred_language?.toUpperCase())}
              {row("Contact method", l.contact_method)}
              {row("Consent", `${l.consent_contact ? "Yes" : "No"} — ${new Date(l.consent_at).toLocaleString("en-CA")}`)}
            </dl>
          </Card>
          {details.length > 0 && <Card title="Request details"><dl className="divide-y divide-line text-sm">{details.map(([k, v]) => <div key={k}>{row(k, String(v))}</div>)}</dl></Card>}
          <Card title="Client message"><p className="whitespace-pre-wrap text-sm">{decrypt(l.message_enc) || <span className="text-muted">No message.</span>}</p></Card>
          {!!consultations?.length && <Card title="Consultations"><ul className="text-sm">{consultations.map((c) => <li key={c.id}>{new Date(c.starts_at).toLocaleString("en-CA", { timeZone: "America/Winnipeg" })} · {c.format} · {c.status}</li>)}</ul></Card>}
        </div>
        <div className="space-y-6">
          <Card title="Status & internal notes">
            {canEdit ? (
              <form action={updateLead} className="space-y-4">
                <input type="hidden" name="id" value={l.id} />
                <label className="block text-sm font-medium">Status<select name="status" defaultValue={l.status} className={`${inputCls} mt-1`}>{Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
                <label className="block text-sm font-medium">Internal notes (encrypted)<textarea name="notes" rows={7} defaultValue={decrypt(l.internal_notes_enc)} className={`${inputCls} mt-1`} /></label>
                <p className="text-xs text-muted">Do not store SIN, banking or detailed medical information here.</p>
                <button className={`${btnCls} w-full`}>Save</button>
              </form>
            ) : <p className="text-sm whitespace-pre-wrap">{decrypt(l.internal_notes_enc) || "No notes."}</p>}
          </Card>
          {hasRole(staff.role, "admin") && (
            <Card title="Delete lead">
              <p className="mb-3 text-sm text-muted">Permanently removes this lead (e.g. on a privacy deletion request). This cannot be undone.</p>
              <form action={deleteLead}><input type="hidden" name="id" value={l.id} /><button className={btnDanger}>Delete permanently</button></form>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
