import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CtaBand } from "@/components/ui";
import Icon from "@/components/Icon";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work & Demos | ShantanuWorks",
  description: "Real projects built by ShantanuWorks, each labelled honestly as live, in development or concept. No invented clients or results.",
  alternates: { canonical: "/work" },
  openGraph: { type: "website", url: `${SITE.url}/work`, siteName: SITE.name, title: "Work & Demos | ShantanuWorks", description: "Real projects built by ShantanuWorks, labelled honestly." },
};

type Item = { title: string; status: "Live" | "In development" | "Concept"; kind: string; text: string; stack: string; href?: string; cta?: string };

const ITEMS: Item[] = [
  {
    title: "ShantanuWorks website and admin", status: "Live", kind: "Our own project",
    text: "This website, including the contact flow, content management and an admin area for managing leads, invoices and pages. It is the working example of how we build.",
    stack: "Next.js, React, TypeScript, Tailwind CSS, Supabase", href: "/contact", cta: "Try the contact flow",
  },
  {
    title: "Guruji chat assistant", status: "Live", kind: "Demo on this site",
    text: "The chat button on this site answers questions about our services from a knowledge base we maintain. It shows the kind of assistant we can build for your own website.",
    stack: "Next.js, Supabase knowledge base",
  },
  {
    title: "SDGVIEW", status: "In development", kind: "Our own product",
    text: "A planned platform that makes sustainability and SDG information easier to understand for everyday users, small businesses, NGOs and education. It is not released yet.",
    stack: "Next.js, Supabase", href: "/products", cta: "About SDGVIEW",
  },
];

const tone: Record<Item["status"], string> = {
  Live: "bg-green-100 text-green-800",
  "In development": "bg-amber-100 text-amber-800",
  Concept: "bg-slate-100 text-slate-700",
};

export default function Work() {
  return (
    <>
      <PageHero eyebrow="Work & Demos" title="What we have actually built." sub="Each project below is real and labelled honestly: live, in development or concept. We do not publish invented clients, reviews or results." />
      <div className="wrap space-y-5 py-16">
        {ITEMS.map((it) => (
          <article key={it.title} className="card grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone[it.status]}`}>{it.status}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{it.kind}</span>
              </div>
              <h2 className="mt-3 text-2xl font-bold">{it.title}</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-600">{it.text}</p>
              <p className="mt-3 text-sm text-slate-500"><b className="text-slate-700">Built with:</b> {it.stack}</p>
            </div>
            {it.href && <Link href={it.href} className="btn-primary whitespace-nowrap">{it.cta} <Icon name="arrow" className="h-4 w-4" /></Link>}
          </article>
        ))}

        <aside className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
          <h2 className="text-lg font-semibold">Client case studies</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            There are no client case studies on this page yet, and we will not invent any. When a client project is finished and the client agrees, it will be added here with real details.
          </p>
          <a href={waLink("Hello ShantanuWorks, I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4">Discuss your project on WhatsApp</a>
        </aside>
      </div>
      <CtaBand title="Want a dashboard, assistant or website like these?" sub="Tell us what you need and we will suggest the smallest useful first version." primary={["/contact", "Start a Project"]} />
    </>
  );
}