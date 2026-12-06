import Link from "next/link";
import { requireStaff } from "@/lib/admin-auth";
import { importStarterArticles } from "../../actions";
import { PageTitle, btnCls, btnOutline } from "../../ui";

export default async function Posts() {
  const { db } = await requireStaff("editor");
  const { data } = await db.from("posts").select("id,slug,locale,title,status,category,legal_reviewed,updated_at").order("updated_at", { ascending: false });
  return (
    <>
      <PageTitle sub="Articles are written in Markdown. Each language version is a separate article with the same slug.">Articles</PageTitle>
      <div className="mb-4 flex flex-wrap gap-3">
        <Link href="/admin/posts/new" className={btnCls}>New article</Link>
        <form action={importStarterArticles}><button className={btnOutline}>Import the 7 starter drafts (EN/RU/HE)</button></form>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase text-muted"><tr>{["Title", "Lang", "Category", "Status", "Reviewed", "Updated"].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">
            {data?.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3"><Link href={`/admin/posts/${p.id}`} className="font-semibold text-emerald hover:underline">{p.title}</Link><span className="block text-xs text-muted">/{p.slug}</span></td>
                <td className="px-4 py-3 uppercase">{p.locale}</td><td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3">{p.status === "published" ? <span className="text-emerald">Published</span> : "Draft"}</td>
                <td className="px-4 py-3">{p.legal_reviewed ? "Yes" : "—"}</td>
                <td className="px-4 py-3">{new Date(p.updated_at).toLocaleDateString("en-CA")}</td>
              </tr>
            ))}
            {!data?.length && <tr><td colSpan={6} className="px-4 py-10 text-center text-muted">No articles yet. Import the starter drafts to begin.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
