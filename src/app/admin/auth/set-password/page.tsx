"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserDb } from "@/lib/supabase/browser";
import { btnCls, inputCls } from "../../ui";

/** Landing page for invitation and password-reset links. */
export default function SetPassword() {
  const router = useRouter();
  const [db] = useState(() => browserDb());
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 12) return setMsg("Use at least 12 characters.");
    const { error } = await db!.auth.updateUser({ password: pw });
    if (error) return setMsg(error.message);
    router.replace("/admin/mfa");
  }
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-line bg-white p-8">
        <h1 className="font-sans text-xl font-bold">Set your password</h1>
        <input className={`${inputCls} mt-4`} type="password" autoComplete="new-password" minLength={12} required value={pw} onChange={(e) => setPw(e.target.value)} aria-label="New password" />
        {msg && <p role="alert" className="mt-3 text-sm text-[#b42318]">{msg}</p>}
        <button className={`${btnCls} mt-5 w-full`}>Save and continue</button>
      </form>
    </main>
  );
}
