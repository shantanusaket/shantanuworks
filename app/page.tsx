import type { Metadata } from "next";
import Link from "next/link";
import { getServices, getSettings, getProduct, getSeo } from "@/lib/data";
import { INDUSTRIES, WHY, PROCESS } from "@/lib/defaults";
import { Section, CtaBand } from "@/components/ui";
import Icon from "@/components/Icon";
import HeroCarousel from "@/components/HeroCarousel";
import SolutionCard from "@/components/SolutionCard";
import { SITE } from "@/lib/site";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const s = await getSeo("/", { title: `${SITE.name} – ${SITE.slogan}`, description: SITE.description });
  return { title: { absolute: s.title }, description: s.description, robots: s.noindex ? { index: false } : undefined, openGraph: { title: s.title, description: s.description } };
}

export default async function Home() {
  const [services, set, product] = await Promise.all([getServices(), getSettings(), getProduct()]);
  return (
    <>
      <HeroCarousel title={set.hero_title} sub={set.hero_sub} slides={services.slice(0, 4).map((s) => ({ slug: s.slug, title: s.title, summary: s.summary, icon: s.icon }))} />

      <Section eyebrow="Introduction" title="Technology should do more than function.">
        <div className="grid gap-8 lg:grid-cols-2">
          <p className="text-lg leading-8 text-slate-600">It should enable better decisions, accelerate execution and create lasting value. ShantanuWorks combines data intelligence, artificial intelligence, modern engineering and strategic thinking to solve complex challenges through practical, scalable digital solutions.</p>
          <p className="text-lg leading-8 text-slate-600">We believe the most valuable technology is not the most sophisticated. <b className="text-navy">It is the technology that creates measurable outcomes.</b></p>
        </div>
      </Section>

      <Section eyebrow="Core capabilities" title="What we build" sub="Four capabilities, one connected system.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (<SolutionCard key={s.slug} service={s} index={i} />))}
        </div>
      </Section>

      <Section dark eyebrow="Featured platform" title={`${product.name} — coming soon`} sub={product.tagline}>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-8">{product.description}</p>
            <p className="mt-4 text-sm text-slate-400">The platform demonstrates how structured knowledge, data intelligence, modern design and scalable technology work together — built and operated by ShantanuWorks.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="btn-violet">About the product</Link>
              <Link href={`/contact?service=${encodeURIComponent(product.name + " early access")}`} className="btn-amber">Coming soon · Notify me</Link>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {product.highlights.map((h: string) => (
              <li key={h} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white"><Icon name="check" className="h-4 w-4 text-cyan-300" />{h}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section eyebrow="Why ShantanuWorks" title="Built on four principles">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={w.t} className="card"><span className="font-display text-3xl font-bold text-brand/30">0{i + 1}</span><h3 className="mt-2 text-lg font-semibold">{w.t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{w.d}</p></div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Industries" title="Who we support">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((x) => (<div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-semibold">{x.t}</h3><p className="mt-1 text-sm text-slate-600">{x.d}</p></div>))}
        </div>
      </Section>

      <Section eyebrow="Our approach" title="Discover → Design → Build → Launch → Evolve">
        <ol className="grid gap-4 md:grid-cols-5">
          {PROCESS.map((p, i) => (<li key={p.t} className="card"><span className="text-xs font-bold text-brand">STEP {i + 1}</span><h3 className="mt-1 font-semibold">{p.t}</h3><p className="mt-2 text-sm text-slate-600">{p.d}</p></li>))}
        </ol>
      </Section>

      <CtaBand title="Let’s Build What Comes Next." sub="Launching a digital platform, implementing AI, modernising operations or creating a new capability — we’re ready to help." secondary={["/contact", "Contact Us"]} />
    </>
  );
}
