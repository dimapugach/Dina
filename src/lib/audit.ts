import "server-only";
import { userDb } from "@/lib/supabase/server";

/** Write an entry to the admin audit log (RLS: actor must be the signed-in staff member). */
export async function audit(action: string, entity?: string, entityId?: string, details?: Record<string, unknown>) {
  const db = await userDb();
  if (!db) return;
  const { data } = await db.auth.getUser();
  if (!data.user) return;
  await db.from("audit_log").insert({ actor_id: data.user.id, actor_email: data.user.email, action, entity, entity_id: entityId, details: details ?? null });
}
