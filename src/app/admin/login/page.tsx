"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { browserDb } from "@/lib/supabase/browser";
import { Monogram } from "@/components/logo";
import { btnCls, inputCls } from "../ui";

function Login() {
  const router = useRouter();
  const e = useSearchParams().get("e");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(e === "forbidden" ? "This account does not have admin access." : e === "config" ? "The admin panel is not configured." : null);
  const [busy, setBusy] = useState(false);
  const [db] = useState(() => browserDb());

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!db) return setMsg("The admin panel is not configured (Supabase keys missing).");
    setBusy(true);
    const { error } = await db.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg("Invalid email or password."); // generic message — no account enumeration
    router.replace("/admin/mfa");
  }
  async function reset() {
    if (!db || !email) return setMsg("Enter your email first.");
    await db.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/admin/auth/set-password` });
    setMsg("If this email belongs to a staff account, a reset link has been sent.");
  }

  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-soft">
        <div className="mb-6 flex items-center gap-3"><Monogram /><div><p className="font-semibold">Dina Griman</p><p className="text-xs text-muted">Secure staff sign-in</p></div></div>
        <label className="block text-sm font-medium">Email<input className={`${inputCls} mt-1`} type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="mt-4 block text-sm font-medium">Password<input className={`${inputCls} mt-1`} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {msg && <p role="alert" className="mt-4 text-sm text-[#b42318]">{msg}</p>}
        <button className={`${btnCls} mt-6 w-full`} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <button type="button" onClick={reset} className="mt-3 w-full cursor-pointer text-sm text-emerald underline">Forgot password?</button>
        <p className="mt-6 text-xs text-muted">Two-factor authentication is required for all staff accounts.</p>
      </form>
    </main>
  );
}
export default function Page() { return <Suspense><Login /></Suspense>; }
