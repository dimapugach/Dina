"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { browserDb } from "@/lib/supabase/browser";
import { btnCls, inputCls } from "../ui";

/** Mandatory TOTP two-factor authentication (Google Authenticator, 1Password, Authy…). */
export default function Mfa() {
  const router = useRouter();
  const [db] = useState(() => browserDb());
  const [factorId, setFactorId] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!db) return;
      const { data: u } = await db.auth.getUser();
      if (!u.user) return router.replace("/admin/login");
      const { data } = await db.auth.mfa.listFactors();
      const verified = data?.totp.find((f) => f.status === "verified");
      if (verified) { setFactorId(verified.id); return; }
      // remove stale unverified factors, then enroll a new one
      for (const f of data?.all ?? []) if (f.status !== "verified") await db.auth.mfa.unenroll({ factorId: f.id });
      const { data: en, error } = await db.auth.mfa.enroll({ factorType: "totp", friendlyName: `Authenticator ${new Date().toISOString().slice(0, 10)}` });
      if (error) return setMsg(error.message);
      setFactorId(en.id); setQr(en.totp.qr_code); setSecret(en.totp.secret);
    })();
  }, [db, router]);

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    if (!db || !factorId) return;
    const { error } = await db.auth.mfa.challengeAndVerify({ factorId, code: code.replace(/\s/g, "") });
    if (error) return setMsg("Invalid code. Try again.");
    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <form onSubmit={verify} className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-soft">
        <h1 className="font-sans text-xl font-bold">Two-factor authentication</h1>
        {qr ? (
          <>
            <p className="mt-2 text-sm text-muted">Scan this QR code with an authenticator app, then enter the 6-digit code.</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt="QR code for authenticator app" className="mx-auto my-4 size-48" />
            <p className="break-all text-center text-xs text-muted">Manual key: <code>{secret}</code></p>
          </>
        ) : <p className="mt-2 text-sm text-muted">Enter the 6-digit code from your authenticator app.</p>}
        <input className={`${inputCls} mt-4 text-center text-lg tracking-[0.4em]`} inputMode="numeric" autoComplete="one-time-code" maxLength={7} required value={code} onChange={(e) => setCode(e.target.value)} aria-label="Authentication code" />
        {msg && <p role="alert" className="mt-3 text-sm text-[#b42318]">{msg}</p>}
        <button className={`${btnCls} mt-5 w-full`}>Verify</button>
        <button type="button" className="mt-3 w-full cursor-pointer text-sm text-muted underline" onClick={async () => { await db?.auth.signOut(); router.replace("/admin/login"); }}>Sign out</button>
      </form>
    </main>
  );
}
