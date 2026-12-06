import { Activity, Briefcase, HeartHandshake, Plane, Smile, Stamp, Users, type LucideProps } from "lucide-react";
import type { Service } from "@/content/services";

const map = { heart: HeartHandshake, activity: Activity, briefcase: Briefcase, smile: Smile, plane: Plane, users: Users, stamp: Stamp };

export function ServiceIcon({ name, ...p }: { name: Service["icon"] } & LucideProps) {
  const I = map[name];
  return <I aria-hidden {...p} />;
}
