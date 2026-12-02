import Link from "next/link";
import Icon from "@/components/Icon";
import { T } from "@/lib/i18n";
import type { Service } from "@/lib/defaults";

// Each card gets its own accent colour and button colour. Public pages show no pricing (see README).
export const ACCENTS = [
  ["#7c3aed", "#4f46e5", "btn-violet"], ["#06b6d4", "#0ea5e9", "btn-cyan"], ["#ec4899", "#be185d", "btn-pink"],
  ["#f59e0b", "#d97706", "btn-amber"], ["#22c55e", "#15803d", "btn-green"], ["#fb923c", "#ea580c", "btn-orange"],
] as const;

export default function SolutionCard({ service: s, index = 0 }: { service: Service; index?: number }) {
  const [from, to, btn] = ACCENTS[index % ACCENTS.length];
  return (
    <article className="card card-hover flex flex-col" style={{ borderTop: `3px solid ${from}` }}>
      <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ backgroundImage: `linear-gradient(135deg,${from},${to})` }}><Icon name={s.icon} /></span>
      <h3 className="text-xl font-semibold">{s.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{s.summary}</p>
      <Link href={`/services#${s.slug}`} className={`${btn} mt-5 self-start`}>
        <T k="learn.more" /> <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </article>
  );
}
