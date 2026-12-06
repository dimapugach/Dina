import Link from "next/link";
import { LayoutDashboard, Inbox, CalendarClock, Star, FileText, Image as ImageIcon, Languages, Settings, Users, ScrollText, ExternalLink } from "lucide-react";
import { features } from "@/lib/env";
import { requireStaff, hasRole, type Role } from "@/lib/admin-auth";
import { NotConfigured } from "../ui";
import { SignOut } from "../sign-out";

const nav: { href: string; label: string; icon: typeof Inbox; min: Role }[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, min: "viewer" },
  { href: "/admin/leads", label: "Leads", icon: Inbox, min: "viewer" },
  { href: "/admin/consultations", label: "Consultations", icon: CalendarClock, min: "viewer" },
  { href: "/admin/reviews", label: "Reviews", icon: Star, min: "editor" },
  { href: "/admin/posts", label: "Articles", icon: FileText, min: "editor" },
  { href: "/admin/content", label: "Content & photos", icon: ImageIcon, min: "editor" },
  { href: "/admin/translations", label: "Translations", icon: Languages, min: "editor" },
  { href: "/admin/settings", label: "Settings", icon: Settings, min: "admin" },
  { href: "/admin/users", label: "Users & roles", icon: Users, min: "owner" },
  { href: "/admin/audit", label: "Audit log", icon: ScrollText, min: "admin" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!features.database) return <NotConfigured />;
  const { staff } = await requireStaff("viewer");
  return (
    <div className="md:flex">
      <aside className="bg-navy text-white md:sticky md:top-0 md:h-dvh md:w-60 md:shrink-0 md:overflow-y-auto">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 p-4">
          <div><p className="font-semibold">Dina Griman</p><p className="text-xs text-white/60">Admin · {staff.role}</p></div>
          <Link href="/" target="_blank" className="text-white/70 hover:text-gold" aria-label="Open website"><ExternalLink className="size-4" /></Link>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto p-2 md:flex-col">
          {nav.filter((n) => hasRole(staff.role, n.min)).map((n) => (
            <Link key={n.href} href={n.href} className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-white/10 hover:text-white">
              <n.icon className="size-4 text-gold" aria-hidden /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 p-2"><p className="truncate px-3 pb-1 text-xs text-white/50">{staff.email}</p><SignOut /></div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
