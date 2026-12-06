import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin-auth";
import { savePost, deletePost } from "../../../actions";
import { Card, PageTitle, L, btnCls, btnOutline, inputCls } from "../../../ui";

const CATS = ["guides", "life", "health", "travel", "immigration", "news", "tips", "video"];

export default async function PostEditor({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  const { id } = await params;
  const sp = await searchParams;
  const { db } = await requireStaff("editor");
  const isNew = id === "new";
  if (!isNew && !/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: p } = isNew ? { data: null } : await db.from("posts").select("*").eq("id", id).maybeSingle();
  if (!isNew && !p) notFound();
  return (
    <>
      <Link href="/admin/posts" className="text-sm text-emerald underline">← All articles</Link>
      <PageTitle sub={p?.status === "published" ? <a className="underline" href={`/${p.locale}/blog/${p.slug}`} target="_blank">View on site</a> : "Draft"}>{isNew ? "New article" : p!.title}</PageTitle>
      {sp.saved && <p role="status" className="mb-4 rounded-lg bg-[#e6f4f0] p-3 text-sm text-emerald">Saved.</p>}
      <form action={savePost} className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <input type="hidden" name="id" value={p?.id ?? ""} />
        <Card>
          <div className="space-y-4">
            <L label="Title"><input name="title" required maxLength={200} defaultValue={p?.title} className={inputCls} /></L>
            <L label="Short summary"><textarea name="excerpt" rows={2} maxLength={400} defaultValue={p?.excerpt ?? ""} className={inputCls} /></L>
            <L label="Body (Markdown)" hint="## Heading, **bold**, - list, [link](https://…). Raw HTML is not rendered. Do not promise approval, prices or payouts."><textarea name="body" rows={22} defaultValue={p?.body ?? ""} className={`${inputCls} font-mono`} dir="auto" /></L>
          </div>
        </Card>
        <div className="space-y-6">
          <Card title="Publishing">
            <div className="space-y-4">
              <L label="Status"><select name="status" defaultValue={p?.status ?? "draft"} className={inputCls}><option value="draft">Draft</option><option value="published">Published</option></select></L>
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="legal_reviewed" defaultChecked={p?.legal_reviewed} className="mt-1" /> I confirm the content was checked for accuracy (required to publish).</label>
              <input type="hidden" name="published_at" value={p?.published_at ?? ""} />
              <button className={`${btnCls} w-full`}>Save</button>
            </div>
          </Card>
          <Card title="Details">
            <div className="space-y-4">
              <L label="Language"><select name="locale" defaultValue={p?.locale ?? "en"} className={inputCls}><option value="en">English</option><option value="ru">Русский</option><option value="he">עברית</option></select></L>
              <L label="URL slug" hint="lowercase-with-dashes; same slug for all languages"><input name="slug" required pattern="[a-z0-9-]+" defaultValue={p?.slug} className={inputCls} /></L>
              <L label="Category"><select name="category" defaultValue={p?.category ?? "guides"} className={inputCls}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></L>
              <L label="Cover image URL"><input type="url" name="cover_url" defaultValue={p?.cover_url ?? ""} className={inputCls} /></L>
              <L label="YouTube video URL (optional)"><input type="url" name="video_url" defaultValue={p?.video_url ?? ""} className={inputCls} /></L>
              <L label="SEO title (≤ 70)"><input name="seo_title" maxLength={70} defaultValue={p?.seo_title ?? ""} className={inputCls} /></L>
              <L label="SEO description (≤ 170)"><textarea name="seo_description" rows={3} maxLength={170} defaultValue={p?.seo_description ?? ""} className={inputCls} /></L>
            </div>
          </Card>
        </div>
      </form>
      {!isNew && <form action={deletePost} className="mt-6"><input type="hidden" name="id" value={p!.id} /><button className={`${btnOutline} text-[#b42318]`}>Delete article</button></form>}
    </>
  );
}
