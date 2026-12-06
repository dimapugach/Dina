"use client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { browserDb } from "@/lib/supabase/browser";

export function SignOut() {
  const router = useRouter();
  return (
    <button type="button" className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10" onClick={async () => { await browserDb()?.auth.signOut(); router.replace("/admin/login"); }}>
      <LogOut className="size-4" aria-hidden /> Sign out
    </button>
  );
}
