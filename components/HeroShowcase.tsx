"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const V = "/brand/video";
const pick = () => { const w = window.innerWidth; return w >= 1100 ? 1280 : w >= 768 ? 960 : 384; };

/**
 * Full-width hero animation. Click the small header logo to start it; it loops (with soft music) until the logo is clicked again.
 * The only control on top of the video is a small sound on/off button (off by default). Nothing else overlays the picture.
 * Protection: no download button, no context menu, no picture-in-picture, the file is loaded as a blob (no direct URL to "save as"),
 * the music is mixed into the video, and a faint watermark is part of the frames. A determined person can still capture
 * what a browser plays (screen capture cannot be blocked on the web), so this is a deterrent, not a lock.
 */
export default function HeroShowcase() {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const url = useRef("");
  const live = useRef(false);
  const busy = useRef(false);
  const [active, setActive] = useState(false);
  const [shown, setShown] = useState(false);
  const [src, setSrc] = useState("");
  const [size, setSize] = useState(1280);
  const [muted, setMuted] = useState(true);
  const [hint, setHint] = useState(true);
  const [still, setStill] = useState(false);

  const announce = (a: boolean) => window.dispatchEvent(new CustomEvent("sw:hero-state", { detail: { active: a } }));
  const free = () => { if (url.current) { URL.revokeObjectURL(url.current); url.current = ""; } };

  const stop = useCallback(() => {
    if (!live.current) return;
    live.current = false; setShown(false); announce(false);
    window.setTimeout(() => { setActive(false); setSrc(""); free(); }, 750);
  }, []);

  const start = useCallback(async () => {
    if (live.current || busy.current) return;
    busy.current = true; live.current = true;
    const s = pick(); setSize(s); setMuted(true); setHint(true);
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setActive(true); announce(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const mp4 = document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') !== "";
      const file = `${V}/hero-${s}.${mp4 ? "mp4" : "webm"}`;
      try {
        const b = await (await fetch(file)).blob();
        if (!live.current) return;
        url.current = URL.createObjectURL(b); setSrc(url.current);
      } catch { if (live.current) setSrc(file); }
    }
    busy.current = false;
  }, []);

  useEffect(() => {
    const f = () => { if (live.current) stop(); else void start(); };
    window.addEventListener("sw:hero-play", f);
    try { if (sessionStorage.getItem("sw_play") === "1") { sessionStorage.removeItem("sw_play"); void start(); } } catch {}
    return () => { window.removeEventListener("sw:hero-play", f); free(); };
  }, [start, stop]);

  useEffect(() => { const v = ref.current; if (v) { v.muted = muted; v.volume = 0.8; } }, [muted, src]);

  useEffect(() => {
    if (!active) return;
    const v = () => ref.current;
    const io = new IntersectionObserver(([e]) => { const el = v(); if (!el) return; if (e.isIntersecting) void el.play().catch(() => {}); else el.pause(); }, { threshold: 0.15 });
    if (box.current) io.observe(box.current);
    const vis = () => { const el = v(); if (!el) return; if (document.hidden) el.pause(); else void el.play().catch(() => {}); };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") stop();
      if (e.key === "PrintScreen") { void navigator.clipboard?.writeText("© ShantanuWorks. Screenshots of this animation are not permitted.").catch(() => {}); }
    };
    document.addEventListener("visibilitychange", vis); window.addEventListener("keyup", key);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); window.removeEventListener("keyup", key); };
  }, [active, stop]);

  if (!active) return null;
  return (
    <div ref={box} className={`sw-protect absolute inset-0 z-20 transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`} style={{ background: "#000515" }}>
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`${V}/hero-${size}-last.webp`} alt="ShantanuWorks. Dream, Design, Deliver." draggable={false} className="h-full w-full object-cover" />
      ) : (
        <video ref={ref} src={src || undefined} poster={`${V}/hero-${size}-first.webp`} className="h-full w-full object-cover" loop muted autoPlay playsInline preload="auto"
          disablePictureInPicture disableRemotePlayback controlsList="nodownload noremoteplayback" draggable={false} aria-label="ShantanuWorks intro animation"
          onContextMenu={(e) => e.preventDefault()} />
      )}
      <div className="absolute inset-0 z-10" onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()} />
      {!still && (
        <button type="button" onClick={() => { setMuted((m) => !m); setHint(false); }} aria-pressed={!muted} aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition hover:bg-black/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
            {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></>}
          </svg>
          {hint && <span className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-white/60" aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
