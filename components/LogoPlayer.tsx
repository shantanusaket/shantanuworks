"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const V = "/brand/video";
type Idle = { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
const ask = (source: "hover" | "click") => window.dispatchEvent(new CustomEvent("sw:hero-request", { detail: { source } }));

/**
 * Header logo box (the 3D SW).
 * - While the page loads: a still of the glowing bird with a soft "flying" effect.
 * - After load and idle: the second half of the intro plays ONCE (bird, then the 3D SW) and stays on the 3D SW. No replay on refresh-free navigation.
 * - Hover or keyboard focus: the full animation with soft music plays inside the hero box. Click does the same and scrolls to the hero.
 * Reduced motion and data-saver users only see the final 3D SW.
 */
export default function LogoPlayer() {
  const [load, setLoad] = useState(false);
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);
  const path = usePathname();
  const t = useRef(0);

  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || c?.saveData || /(^|-)2g$/.test(c?.effectiveType || "")) { setStill(true); return; }
    let off = false;
    const go = () => { if (!off) setLoad(true); };
    const start = () => { const idle = (window as unknown as Idle).requestIdleCallback; if (idle) idle(go, { timeout: 3000 }); else setTimeout(go, 1500); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { off = true; window.removeEventListener("load", start); window.clearTimeout(t.current); };
  }, []);

  const hover = () => { if (path === "/") ask("hover"); };
  const click = () => {
    if (path === "/") { window.scrollTo({ top: 0, behavior: "smooth" }); window.clearTimeout(t.current); t.current = window.setTimeout(() => ask("click"), 450); }
    else { try { sessionStorage.setItem("sw_play", "1"); } catch {} }
  };

  return (
    <Link href="/" onClick={click} onMouseEnter={hover} onFocus={hover} aria-label="ShantanuWorks home. Hover to play the logo animation"
      className="sw-protect relative block h-[44px] w-[84px] shrink-0 overflow-hidden rounded-lg bg-[#000515] sm:h-[50px] sm:w-[96px]" onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${V}/header-192-${still ? "last" : "bird"}.webp`} alt="" width={96} height={50} decoding="async" draggable={false}
        className={`absolute inset-0 h-full w-full object-contain ${still || ready ? "" : "sw-fly"}`} />
      {load && !still && (
        <video className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          width={96} height={50} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} disablePictureInPicture disableRemotePlayback controlsList="nodownload noremoteplayback"
          onContextMenu={(e) => e.preventDefault()} onPlaying={() => setReady(true)}
          onCanPlay={(e) => { if (!ready && e.currentTarget.currentTime === 0) void e.currentTarget.play().catch(() => {}); }}>
          <source src={`${V}/header-192.mp4`} type="video/mp4" />
          <source src={`${V}/header-192.webm`} type="video/webm" />
        </video>
      )}
    </Link>
  );
}
