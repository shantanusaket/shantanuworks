"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Icon from "@/components/Icon";
import { T } from "@/lib/i18n";
import HeroShowcase from "@/components/HeroShowcase";

type Slide = { slug: string; title: string; summary: string; icon: string };
const GLOW = ["#7c3aed", "#06b6d4", "#ec4899", "#f59e0b", "#22c55e"];
const BTN = ["btn-cyan", "btn-pink", "btn-amber", "btn-green"];
const BARS = [40, 70, 55, 90, 65, 80, 50];

export default function HeroCarousel({ title, sub, slides }: { title: string; sub: string; slides: Slide[] }) {
  const n = slides.length + 1;
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [lock, setLock] = useState(false);
  const iRef = useRef(0);
  iRef.current = i;
  const x0 = useRef<number | null>(null);
  const go = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    // the header logo asks for the animation: show slide 1 first, then let the hero box play it
    const req = (e: Event) => { const s = (e as CustomEvent<{ source: string }>).detail?.source || "click"; const wait = iRef.current !== 0 ? 750 : 0; setI(0); window.setTimeout(() => window.dispatchEvent(new CustomEvent("sw:hero-play", { detail: { source: s } })), wait); };
    const st = (e: Event) => setLock(!!(e as CustomEvent<{ active: boolean }>).detail?.active);
    window.addEventListener("sw:hero-request", req); window.addEventListener("sw:hero-state", st);
    return () => { window.removeEventListener("sw:hero-request", req); window.removeEventListener("sw:hero-state", st); };
  }, []);

  useEffect(() => {
    if (hold || lock || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(t);
  }, [hold, lock, n]);

  return (
    <section className="dark-mesh overflow-hidden" aria-roledescription="carousel" aria-label="ShantanuWorks highlights"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (x0.current === null) return; const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); x0.current = null; }}>
      <div className="relative">
        <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
          {/* Slide 1: brand hero */}
          <div className="min-w-full" role="group" aria-roledescription="slide" aria-label={`1 of ${n}`} aria-hidden={i !== 0}>
            <div className="wrap grid items-center gap-12 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:grid-cols-[1.15fr_.85fr]">
              <div>
                <p className="eyebrow !text-cyan-300"><T k="hero.kicker" /></p>
                <h1 className="mt-4 text-5xl font-bold leading-[1.05] !text-white sm:text-6xl">{title.replace(/\.$/, "")}<span className="grad-text">.</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{sub}</p>
                <p className="mt-4 font-display text-lg font-semibold text-cyan-300"><T k="hero.tag" /></p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/services" tabIndex={i === 0 ? 0 : -1} className="btn-primary"><T k="cta.explore" /> <Icon name="arrow" className="h-4 w-4" /></Link>
                  <Link href="/products" tabIndex={i === 0 ? 0 : -1} className="btn-amber"><T k="cta.sdgview" /> <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-bold uppercase">Soon</span></Link>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-xl">
                <div className="absolute -inset-6 rounded-[2rem] bg-violet-600/30 blur-3xl" aria-hidden />
                <HeroShowcase />
              </div>
            </div>
          </div>
          {/* Slides 2+: one per service, driven by the admin-managed services list */}
          {slides.map((s, k) => {
            const idx = k + 1, glow = GLOW[idx % GLOW.length], on = i === idx;
            return (
              <div key={s.slug} className="min-w-full" role="group" aria-roledescription="slide" aria-label={`${idx + 1} of ${n}`} aria-hidden={!on}>
                <div className="wrap grid items-center gap-12 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:grid-cols-[1.15fr_.85fr]">
                  <div>
                    <h2 className="mt-4 text-4xl font-bold leading-tight !text-white sm:text-5xl">{s.title}</h2>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{s.summary}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href={`/services#${s.slug}`} tabIndex={on ? 0 : -1} className={BTN[k % BTN.length]}><T k="learn.more" /> <Icon name="arrow" className="h-4 w-4" /></Link>
                      <Link href={`/contact?service=${encodeURIComponent(s.title)}`} tabIndex={on ? 0 : -1} className="btn-ghost"><T k="cta.start" /></Link>
                    </div>
                  </div>
                  <div className="vis" style={{ "--sc": glow } as CSSProperties} aria-hidden="true">
                    <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ backgroundImage: `linear-gradient(135deg,${glow},#0f172a)` }}><Icon name={s.icon} /></span>
                    <div className="vis-bars">{BARS.map((h, b) => (<i key={b} style={{ "--h": `${h}%`, animationDelay: `${b * 0.15}s` } as CSSProperties} />))}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg leading-none text-white transition hover:bg-white/25">‹</button>
          <div className="flex items-center gap-2">
            {Array.from({ length: n }, (_, k) => (
            <button key={k} type="button" onClick={() => go(k)} aria-label={`Go to slide ${k + 1}`} aria-current={i === k}
              className={`h-2.5 rounded-full transition-all ${i === k ? "w-8 bg-white" : "w-2.5 bg-white/40"}`} />
          ))}
          </div>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next slide" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg leading-none text-white transition hover:bg-white/25">›</button>
        </div>
      </div>
</section>
  );
}
