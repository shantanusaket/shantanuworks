"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const V = "/brand/video";
type Idle = { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };

/**
 * Header logo box.
 * 1. While the page loads: a tiny still of the glowing bird with a soft "flying" effect (about 5 KB).
 * 2. When the page has finished loading and the browser is idle: the complete intro plays once (morning flock, light burst,
 *    bird, SW, oval swoosh) and the last frame stays. Nothing else appears on hover. Hover or keyboard focus replays it.
 * 3. Click: scrolls to the hero and plays the full showcase there.
 * Reduced motion and data-saver users get only the final still.
 */
export default function LogoPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || c?.saveData || /(^|-)2g$/.test(c?.effectiveType || "")) { setStill(true); return; }
    let off = false;
    const go = () => { if (!off) setLoad(true); };
    const start = () => { const idle = (window as unknown as Idle).requestIdleCallback; if (idle) idle(go, { timeout: 3000 }); else setTimeout(go, 1500); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { off = true; window.removeEventListener("load", start); };
  }, []);

  const replay = () => { const v = ref.current; if (!v || !done) return; v.currentTime = 0; setDone(false); void v.play().catch(() => setDone(true)); };
  const onClick = () => {
    if (path === "/") { window.scrollTo({ top: 0, behavior: "smooth" }); window.dispatchEvent(new Event("sw:hero-play")); }
    else { try { sessionStorage.setItem("sw_play", "1"); } catch {} }
  };

  return (
    <Link href="/" onClick={onClick} onMouseEnter={replay} onFocus={replay} aria-label="ShantanuWorks home. Plays the intro animation"
      className="relative block h-[50px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-[#000515]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${V}/header-192-${still ? "last" : "bird"}.webp`} alt="" width={96} height={50} decoding="async" draggable={false}
        className={`absolute inset-0 h-full w-full object-contain ${still || ready ? "" : "sw-fly"}`} />
      {load && !still && (
        <video ref={ref} className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          width={96} height={50} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} disablePictureInPicture controlsList="nodownload noremoteplayback"
          onContextMenu={(e) => e.preventDefault()} onPlaying={() => setReady(true)}
          onCanPlay={(e) => { if (!ready && !done && e.currentTarget.currentTime === 0) void e.currentTarget.play().catch(() => setDone(true)); }}
          onEnded={() => setDone(true)}>
          <source src={`${V}/header-192.webm`} type="video/webm" />
          <source src={`${V}/header-192.mp4`} type="video/mp4" />
        </video>
      )}
    </Link>
  );
}
