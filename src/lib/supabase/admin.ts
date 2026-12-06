import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, features } from "@/lib/env";

let client: SupabaseClient | null = null;

/** Service-role client. Bypasses RLS — use ONLY in server code after validating input. */
export function adminDb(): SupabaseClient | null {
  if (!features.database) return null;
  if (!client) {
    client = createClient(env.supabaseUrl, env.supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
