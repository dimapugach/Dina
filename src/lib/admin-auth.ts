import "server-only";
import { redirect } from "next/navigation";
import { userDb } from "@/lib/supabase/server";

export type Role = "owner" | "admin" | "editor" | "viewer";
const rank: Record<Role, number> = { owner: 4, admin: 3, editor: 2, viewer: 1 };

export type StaffContext = {
  db: NonNullable<Awaited<ReturnType<typeof userDb>>>;
  user: { id: string; email?: string };
  staff: { role: Role; full_name: string | null; email: string };
};

/** Load the signed-in staff member, enforcing 2FA and minimum role. Redirects otherwise. */
export async function requireStaff(min: Role = "viewer"): Promise<StaffContext> {
  const db = await userDb();
  if (!db) redirect("/admin/login?e=config");
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: aal } = await db.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") redirect("/admin/mfa");
  const { data: staff } = await db.from("staff").select("role,full_name,email,active").eq("user_id", user.id).maybeSingle();
  if (!staff || !staff.active) redirect("/admin/login?e=forbidden");
  if (rank[staff.role as Role] < rank[min]) redirect("/admin?e=role");
  return { db, user, staff: { role: staff.role as Role, full_name: staff.full_name, email: staff.email } };
}

export const hasRole = (role: Role, min: Role) => rank[role] >= rank[min];

/** Non-redirecting variant for route handlers. */
export async function staffOrNull(min: Role = "viewer"): Promise<StaffContext | null> {
  const db = await userDb();
  if (!db) return null;
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data: aal } = await db.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") return null;
  const { data: staff } = await db.from("staff").select("role,full_name,email,active").eq("user_id", user.id).maybeSingle();
  if (!staff?.active || rank[staff.role as Role] < rank[min]) return null;
  return { db, user, staff: { role: staff.role as Role, full_name: staff.full_name, email: staff.email } };
}
