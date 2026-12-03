"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const V = "/brand/video";
type Idle = { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };

/**
 * Header logo box.
 * - While the page loads it shows a still of the glowing bird with a soft "flying" effect (about 5 KB).
 * - When the page has loaded and the browser is idle it plays the second half of the intro (bird, SW, oval swoosh) ONCE and keeps
 *   the last frame. It never replays on hover. A page refresh plays it again.
 * - Click toggles the looping full-width animation in the hero.
 * Reduced motion and data-saver users only get the final still.
 */
export default function LogoPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);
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

  const onClick = () => {
    if (path === "/") { window.scrollTo({ top: 0, behavior: "smooth" }); window.dispatchEvent(new Event("sw:hero-play")); }
    else { try { sessionStorage.setItem("sw_play", "1"); } catch {} }
  };

  return (
    <Link href="/" onClick={onClick} aria-label="ShantanuWorks home. Click to play the intro animation in the hero"
      className="sw-protect relative block h-[50px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-[#000515]" onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${V}/header-192-${still ? "last" : "bird"}.webp`} alt="" width={96} height={50} decoding="async" draggable={false}
        className={`absolute inset-0 h-full w-full object-contain ${still || ready ? "" : "sw-fly"}`} />
      {load && !still && (
        <video ref={ref} className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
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
