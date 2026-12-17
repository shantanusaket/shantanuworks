"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { T, useLang, LANGS } from "@/lib/i18n";
import Icon from "@/components/Icon";
import AnnouncementBar from "@/components/AnnouncementBar";
import LogoPlayer from "@/components/LogoPlayer";

// Home is the logo. Contact and Start a Project were the same page, so there is one attractive call to action. "How We Work" lives on that page.
const NAV = [["/services", "nav.services"], ["/work", "nav.work"], ["/products", "nav.products"], ["/about", "nav.about"], ["/insights", "nav.insights"]] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { lang, setLang } = useLang();
  const select = (
    <select value={lang} onChange={(e) => setLang(e.target.value)} className="lang-select" aria-label="Language">
      {Object.entries(LANGS).map(([k, n]) => (<option key={k} value={k}>{n}</option>))}
    </select>
  );
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/85 backdrop-blur-xl">
        <div className="wrap grid h-[68px] grid-cols-[auto_1fr_auto] items-center gap-4 xl:gap-8">
          <div className="flex min-w-0 items-center gap-3">
            <LogoPlayer />
            <Link href="/" className="min-w-0 whitespace-nowrap leading-tight" aria-label="ShantanuWorks home">
              <span className="block font-display text-[16px] font-extrabold tracking-tight text-white sm:text-lg">SHANTANU<span style={{ color: "#a78bfa" }}>WORKS</span></span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[9.5px] font-medium tracking-[0.12em] text-slate-300 sm:text-[10.5px] sm:tracking-[0.14em]">
                <i className="h-px w-2.5 bg-slate-400/60 sm:w-3" aria-hidden="true" />Dream · Design · Deliver<i className="h-px w-2.5 bg-slate-400/60 sm:w-3" aria-hidden="true" />
              </span>
            </Link>
          </div>
          <nav className="hidden items-center justify-center gap-1 xl:flex" aria-label="Main">
            {NAV.map(([href, k]) => (
              <Link key={href} href={href} prefetch className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${path === href ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"}`}>
                <T k={k} />
              </Link>
            ))}
          </nav>
          <div className="col-start-3 flex items-center justify-end gap-2.5">
            <span className="hidden sm:block">{select}</span>
            <Link href="/contact" prefetch className="btn-violet hidden whitespace-nowrap !px-5 !py-2.5 sm:inline-flex"><T k="cta.start" /> <Icon name="arrow" className="h-4 w-4" /></Link>
            <button className="rounded-lg p-2 text-white xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <Icon name={open ? "x" : "menu"} />
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-white/10 bg-navy px-5 pb-5 xl:hidden" aria-label="Mobile">
            {NAV.map(([href, k]) => (
              <Link key={href} href={href} prefetch onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 text-slate-200"><T k={k} /></Link>
            ))}
            <div className="mt-4 flex items-center gap-3 sm:hidden">{select}</div>
            <Link href="/contact" prefetch onClick={() => setOpen(false)} className="btn-violet mt-4 w-full whitespace-nowrap"><T k="cta.start" /> <Icon name="arrow" className="h-4 w-4" /></Link>
          </nav>
        )}
      </header>
    </>
  );
}
