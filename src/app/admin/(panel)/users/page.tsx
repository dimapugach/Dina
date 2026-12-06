import { requireStaff } from "@/lib/admin-auth";
import { inviteUser, updateStaff } from "../../actions";
import { Card, PageTitle, L, btnCls, btnOutline, inputCls } from "../../ui";

const ROLES = [["owner", "Owner — everything, incl. users"], ["admin", "Admin — leads, export, settings"], ["editor", "Editor — content, reviews, articles, lead statuses"], ["viewer", "Viewer — read only"]];

export default async function Users() {
  const { db, user } = await requireStaff("owner");
  const { data } = await db.from("staff").select("user_id,email,full_name,role,active,created_at").order("created_at");
  return (
    <>
      <PageTitle sub="Every account must set up two-factor authentication at first sign-in.">Users & roles</PageTitle>
      <Card className="mb-6" title="Invite a user">
        <form action={inviteUser} className="flex flex-wrap items-end gap-3">
          <L label="Email"><input type="email" name="email" required className={`${inputCls} w-64`} /></L>
          <L label="Name"><input name="full_name" className={`${inputCls} w-48`} /></L>
          <L label="Role"><select name="role" defaultValue="editor" className={`${inputCls} w-72`}>{ROLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></L>
          <button className={btnCls}>Send invitation</button>
        </form>
      </Card>
      <ul className="space-y-3">
        {data?.map((s) => (
          <li key={s.user_id} className="rounded-xl border border-line bg-white p-4">
            <form action={updateStaff} className="flex flex-wrap items-center gap-3 text-sm">
              <input type="hidden" name="user_id" value={s.user_id} />
              <span className="min-w-56 flex-1"><span className="font-semibold">{s.full_name || s.email}</span>{s.user_id === user.id && " (you)"}<span className="block text-muted">{s.email}</span></span>
              <select name="role" defaultValue={s.role} className={`${inputCls} w-40`} aria-label="Role">{ROLES.map(([v]) => <option key={v} value={v}>{v}</option>)}</select>
              <label className="flex items-center gap-1"><input type="checkbox" name="active" defaultChecked={s.active} /> Active</label>
              <button className={btnOutline}>Save</button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
