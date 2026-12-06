import Link from "next/link";
import { requireStaff } from "@/lib/admin-auth";
import { PageTitle, btnOutline } from "../../ui";

export default async function Audit({ searchParams }: PageProps<"/admin/audit">) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const { db } = await requireStaff("admin");
  const { data } = await db.from("audit_log").select("id,at,actor_email,action,entity,entity_id,details").order("at", { ascending: false }).range((page - 1) * 100, page * 100 - 1);
  return (
    <>
      <PageTitle sub="Who did what and when. Entries cannot be edited.">Audit log</PageTitle>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase text-muted"><tr>{["Time", "User", "Action", "Object", "Details"].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">
            {data?.map((a) => (
              <tr key={a.id}><td className="px-4 py-2 whitespace-nowrap">{new Date(a.at).toLocaleString("en-CA", { timeZone: "America/Winnipeg" })}</td><td className="px-4 py-2">{a.actor_email ?? "system"}</td><td className="px-4 py-2 font-medium">{a.action}</td><td className="px-4 py-2">{a.entity}{a.entity_id && <span className="block text-xs text-muted">{a.entity_id}</span>}</td><td className="px-4 py-2 text-xs text-muted">{a.details ? JSON.stringify(a.details) : ""}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <nav className="mt-4 flex gap-3 text-sm">{page > 1 && <Link className={btnOutline} href={`?page=${page - 1}`}>Newer</Link>}{data?.length === 100 && <Link className={btnOutline} href={`?page=${page + 1}`}>Older</Link>}</nav>
    </>
  );
}
