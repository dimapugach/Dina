import { requireStaff } from "@/lib/admin-auth";
import { features } from "@/lib/env";
import { saveReview, deleteReview } from "../../actions";
import { Card, PageTitle, L, btnCls, btnOutline, inputCls } from "../../ui";

type R = { id: string; author_name: string; rating: number | null; body: string; review_date: string | null; source: string; source_url: string | null; verified_by: string | null; approved: boolean };

function ReviewForm({ r }: { r?: R }) {
  return (
    <form action={saveReview} className="grid gap-4 md:grid-cols-2">
      <input type="hidden" name="id" value={r?.id ?? ""} />
      <L label="Author name (as shown at the source)"><input name="author_name" required maxLength={100} defaultValue={r?.author_name} className={inputCls} /></L>
      <L label="Source"><select name="source" defaultValue={r?.source ?? "google"} className={inputCls}><option value="google">Google</option><option value="facebook">Facebook</option><option value="email">Email / written (with permission)</option><option value="other">Other</option></select></L>
      <L label="Rating at the source (optional)" hint="Only if the original review has a star rating."><select name="rating" defaultValue={r?.rating ?? ""} className={inputCls}><option value="">No rating</option>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}</select></L>
      <L label="Review date"><input type="date" name="review_date" defaultValue={r?.review_date ?? ""} className={inputCls} /></L>
      <div className="md:col-span-2"><L label="Review text (verbatim, do not edit the meaning)"><textarea name="body" required rows={4} maxLength={3000} defaultValue={r?.body} className={inputCls} /></L></div>
      <L label="Link to the original review" hint="Strongly recommended"><input type="url" name="source_url" defaultValue={r?.source_url ?? ""} className={inputCls} /></L>
      <L label="Verified by (your name)" hint="Confirms you checked that this review really exists / the client agreed to publication."><input name="verified_by" required minLength={2} defaultValue={r?.verified_by ?? ""} className={inputCls} /></L>
      <label className="flex items-center gap-2 text-sm md:col-span-2"><input type="checkbox" name="approved" defaultChecked={r?.approved} /> Show on the website</label>
      <div className="md:col-span-2"><button className={btnCls}>{r ? "Save" : "Add review"}</button></div>
    </form>
  );
}

export default async function Reviews() {
  const { db } = await requireStaff("editor");
  const { data } = await db.from("reviews").select("*").order("created_at", { ascending: false });
  return (
    <>
      <PageTitle sub="Only real, verifiable reviews. Never write, edit or invent reviews or ratings.">Reviews</PageTitle>
      <Card className="mb-6" title="Google reviews">
        <p className="text-sm text-muted">{features.places ? "Connected: Google reviews and the real rating are loaded automatically from the Google Places API (refreshed every 6 hours)." : "Not connected. Add GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID (see docs/GOOGLE.md) to show reviews directly from Google."}</p>
      </Card>
      <Card className="mb-6" title="Add a verified review manually"><ReviewForm /></Card>
      <div className="space-y-4">
        {data?.map((r: R) => (
          <details key={r.id} className="rounded-2xl border border-line bg-white p-5">
            <summary className="cursor-pointer text-sm"><span className="font-semibold">{r.author_name}</span> · {r.source}{r.rating ? ` · ${r.rating}★` : ""} · {r.approved ? <span className="text-emerald">shown</span> : <span className="text-muted">hidden</span>}<span className="mt-1 block text-muted">{r.body.slice(0, 140)}{r.body.length > 140 ? "…" : ""}</span></summary>
            <div className="mt-4 border-t border-line pt-4"><ReviewForm r={r} />
              <form action={deleteReview} className="mt-3"><input type="hidden" name="id" value={r.id} /><button className={`${btnOutline} text-[#b42318]`}>Delete</button></form>
            </div>
          </details>
        ))}
        {!data?.length && <p className="text-sm text-muted">No manual reviews yet.</p>}
      </div>
    </>
  );
}
