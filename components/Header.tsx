"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { T, useLang, LANGS } from "@/lib/i18n";
import Icon from "@/components/Icon";
import AnnouncementBar from "@/components/AnnouncementBar";
import LogoPlayer from "@/components/LogoPlayer";

const NAV = [
  ["/", "nav.home"], ["/services", "nav.services"], ["/products", "nav.products"],
  ["/how-we-work", "nav.how"], ["/about", "nav.about"], ["/insights", "nav.insights"], ["/contact", "nav.contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { lang, setLang } = useLang();
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/85 backdrop-blur-xl">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoPlayer />
            <Link href="/" className="leading-tight" aria-label="ShantanuWorks home">
              <span className="block font-display text-lg font-bold tracking-tight text-white">SHANTANU<span style={{ color: "#a78bfa" }}>WORKS</span></span>
              <span className="block text-[11px] font-medium tracking-[0.16em] text-slate-300">Dream. Design. Deliver.</span>
            </Link>
          </div>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map(([href, k]) => (
              <Link key={href} href={href} className={`rounded-lg px-3 py-2 text-sm font-medium transition ${path === href ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"}`}>
                <T k={k} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <select value={lang} onChange={(e) => setLang(e.target.value)} className="lang-select" aria-label="Language">
              {Object.entries(LANGS).map(([k, n]) => (<option key={k} value={k}>{n}</option>))}
            </select>
            <Link href="/contact" className="btn-violet hidden !py-2 sm:inline-flex"><T k="cta.start" /></Link>
            <button className="rounded-lg p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <Icon name={open ? "x" : "menu"} />
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-white/10 bg-navy px-5 pb-5 lg:hidden" aria-label="Mobile">
            {NAV.map(([href, k]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 text-slate-200"><T k={k} /></Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-violet mt-4 w-full"><T k="cta.start" /></Link>
          </nav>
        )}
      </header>
    </>
  );
}
