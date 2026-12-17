import type { Metadata } from "next";
import Link from "next/link";
import { getSeo } from "@/lib/data";
import { OFFER } from "@/lib/offer";
import { PROCESS_STEPS, AUDIENCE, REASONS } from "@/lib/home";
import { Section, CtaBand } from "@/components/ui";
import Icon from "@/components/Icon";
import HeroShowcase from "@/components/HeroShowcase";
import JsonLd from "@/components/JsonLd";
import { SITE, waLink } from "@/lib/site";

export const revalidate = 60;

const TITLE = "Dashboards, AI Solutions & Automation for Growing Businesses | ShantanuWorks";
const DESC = "ShantanuWorks builds dashboards, data analytics, AI assistants, automation systems, websites and MVPs for startups, small businesses and NGOs in India. Start with a free conversation.";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSeo("/", { title: TITLE, description: DESC });
  return {
    title: { absolute: s.title }, description: s.description, alternates: { canonical: "/" },
    robots: s.noindex ? { index: false } : undefined,
    openGraph: { type: "website", url: SITE.url, siteName: SITE.name, title: s.title, description: s.description },
  };
}

export default function Home() {
  return (
    <>
           <section className="dark-mesh overflow-hidden">
        <div className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="eyebrow !text-cyan-300">Digital studio in Purnea, Bihar, India</p>
            <h1 className="reveal mt-4 text-4xl font-bold !text-white sm:text-5xl">
              Build Dashboards, AI Solutions &amp; Automation Systems for Growing Businesses
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              We design and build the dashboards, analytics, AI assistants, automation, websites and first product versions that small and growing organisations actually use, from first idea to a live system.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start a Project <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Icon name="whatsapp" className="h-4 w-4" /> WhatsApp Now</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-cyan-300" />Free first conversation</li>
              <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-cyan-300" />Written scope and quote before work starts</li>
              <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-cyan-300" />You own the final deliverables once paid</li>
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-6 rounded-[2rem] bg-violet-600/30 blur-3xl" aria-hidden />
            <HeroShowcase />
          </div>
        </div>
      </section>
      <Section dark eyebrow="Proof, honestly" title="See what we have actually built" sub="We list real builds and label each one: live, in development or concept. We do not publish invented clients or results.">
        <Link href="/work" className="btn-primary">View Work &amp; Demos <Icon name="arrow" className="h-4 w-4" /></Link>
      </Section>

      <CtaBand title="Tell us what you want to build." sub="Share your idea in a few lines. You will get a clear next step, not a sales script." primary={["/contact", "Start a Project"]} secondary={[waLink(), "WhatsApp Now"]} />

      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ProfessionalService", name: SITE.name, url: SITE.url, description: DESC,
        telephone: SITE.phone, email: SITE.email, areaServed: "IN",
        address: { "@type": "PostalAddress", addressLocality: "Purnea", addressRegion: "Bihar", addressCountry: "IN" },
        makesOffer: OFFER.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.summary } })),
      }} />
    </>
  );
}