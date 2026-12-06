import Link from "next/link";
import { requireStaff } from "@/lib/admin-auth";
import { flatten, baseDictionary } from "@/lib/i18n/dictionaries";
import { saveTranslation } from "../../actions";
import { PageTitle, btnCls, btnOutline, inputCls } from "../../ui";

const PAGE = 40;

export default async function Translations({ searchParams }: PageProps<"/admin/translations">) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const { db } = await requireStaff("editor");
  const locale = (["en", "ru", "he"].includes(one("locale")) ? one("locale") : "ru") as "en" | "ru" | "he";
  const q = one("q").toLowerCase(), page = Math.max(1, Number(one("page")) || 1), onlyChanged = one("changed") === "1";
  const base = flatten(baseDictionary(locale)), en = flatten(baseDictionary("en"));
  const { data: ov } = await db.from("translation_overrides").select("key,value").eq("locale", locale);
  const overrides = Object.fromEntries((ov ?? []).map((o) => [o.key, o.value]));
  const keys = Object.keys(base).filter((k) => (!onlyChanged || k in overrides) && (!q || k.toLowerCase().includes(q) || base[k].toLowerCase().includes(q) || en[k]?.toLowerCase().includes(q)));
  const pages = Math.max(1, Math.ceil(keys.length / PAGE));
  const slice = keys.slice((page - 1) * PAGE, page * PAGE);
  const qs = (p: number) => new URLSearchParams({ locale, q, ...(onlyChanged && { changed: "1" }), page: String(p) }).toString();

  return (
    <>
      <PageTitle sub="Edit any interface text. Overrides are stored in the database; clear a field (or press Reset) to return to the default. Service pages and articles are edited separately.">Translations</PageTitle>
      <form className="mb-4 flex flex-wrap items-end gap-3 rounded-2xl border border-line bg-white p-4">
        <label className="text-sm">Language<select name="locale" defaultValue={locale} className={`${inputCls} mt-1 w-36`}><option value="en">English</option><option value="ru">Русский</option><option value="he">עברית</option></select></label>
        <label className="text-sm">Search<input name="q" defaultValue={q} className={`${inputCls} mt-1 w-64`} placeholder="Text or key" /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="changed" value="1" defaultChecked={onlyChanged} /> Only edited</label>
        <button className={btnCls}>Show</button>
      </form>
      <p className="mb-3 text-sm text-muted">{keys.length} text(s)</p>
      <ul className="space-y-3">
        {slice.map((k) => (
          <li key={k} className="rounded-xl border border-line bg-white p-4">
            <form action={saveTranslation} className="space-y-2">
              <input type="hidden" name="locale" value={locale} /><input type="hidden" name="key" value={k} />
              <div className="flex flex-wrap justify-between gap-2 text-xs"><code className="text-muted">{k}</code>{k in overrides && <span className="font-semibold text-gold-ink">edited</span>}</div>
              {locale !== "en" && <p className="text-xs text-muted">EN: {en[k]}</p>}
              <textarea name="value" rows={Math.min(6, Math.ceil((overrides[k] ?? base[k]).length / 90) + 1)} defaultValue={overrides[k] ?? base[k]} dir={locale === "he" ? "rtl" : "ltr"} className={inputCls} aria-label={k} />
              <div className="flex gap-2"><button className={btnCls}>Save</button>{k in overrides && <button name="reset" value="1" className={btnOutline}>Reset to default</button>}</div>
            </form>
          </li>
        ))}
      </ul>
      {pages > 1 && <nav className="mt-4 flex items-center gap-3 text-sm" aria-label="Pagination">{page > 1 && <Link className={btnOutline} href={`?${qs(page - 1)}`}>Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link className={btnOutline} href={`?${qs(page + 1)}`}>Next</Link>}</nav>}
    </>
  );
}
