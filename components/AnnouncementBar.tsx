"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { T } from "@/lib/i18n";

// Offers scroll continuously from right to left and pause on hover. Edit the wording in lib/i18n.tsx (keys offer.text, offer.2, offer.3).
// Optional env: NEXT_PUBLIC_OFFER_ENABLED=0 hides the bar, NEXT_PUBLIC_OFFER_UNTIL=YYYY-MM-DD hides it after that date (IST).
const ON = process.env.NEXT_PUBLIC_OFFER_ENABLED !== "0";
const UNTIL = process.env.NEXT_PUBLIC_OFFER_UNTIL || "";
const OFFERS = [
  ["offer.text", "/contact?service=Inauguration%20offer"],
  ["offer.2", "/contact?service=Free%20discovery%20call"],
  ["offer.3", "/contact"],
] as const;

export default function AnnouncementBar() {
  const [hide, setHide] = useState(!ON);
  useEffect(() => {
    let closed = false;
    try { closed = sessionStorage.getItem("sw_offer") === "x"; } catch {}
    const expired = !!UNTIL && Date.now() > new Date(`${UNTIL}T23:59:59+05:30`).getTime();
    setHide(!ON || closed || expired);
  }, []);
  if (hide) return null;
  const row = (dup: boolean) => (
    <div className="flex shrink-0" aria-hidden={dup || undefined}>
      {OFFERS.map(([k, href]) => (
        <Link key={k} href={href} tabIndex={dup ? -1 : undefined} className="mx-8 inline-flex items-center gap-2 whitespace-nowrap hover:underline">
          <span aria-hidden="true">🎉</span><T k={k} />
          <span className="rounded-full bg-navy px-3 py-0.5 text-xs font-bold text-white"><T k="offer.btn" /></span>
        </Link>
      ))}
    </div>
  );
  return (
    <div className="offer-bar relative" role="region" aria-label="Offers">
      <div className="marquee-wrap overflow-hidden py-2 pr-10 text-sm font-semibold">
        <div className="marquee-track flex w-max">{row(false)}{row(true)}</div>
      </div>
      <button type="button" aria-label="Close offers" className="absolute right-2 top-1/2 -translate-y-1/2 px-2 text-lg leading-none text-white"
        onClick={() => { try { sessionStorage.setItem("sw_offer", "x"); } catch {} setHide(true); }}>×</button>
    </div>
  );
}
