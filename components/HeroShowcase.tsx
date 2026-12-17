"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const V = "/brand/video";
const pick = () => (window.innerWidth >= 768 ? 960 : 640);

/**
 * The hero box. At rest it shows the 3D SW with the wordmark and slogan. When the header logo is hovered (or clicked) the full animation
 * plays inside this box, edge to edge, from start to end, with soft music mixed into the video so picture and sound are always in sync.
 * It then stays on the final frame. The only control is a small speaker button (sound is off until the visitor turns it on).
 * Protection: no download button, no context menu, no picture-in-picture, the file is loaded as a blob and carries a faint watermark.
 * Screen capture cannot be blocked on the web, so this is a deterrent, not a lock.
 */
export default function HeroShowcase() {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const url = useRef("");
  const busy = useRef(false);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(false);
  const [src, setSrc] = useState("");
  const [size, setSize] = useState(960);
  const [muted, setMuted] = useState(true);
  const [hint, setHint] = useState(true);
  const [still, setStill] = useState(false);

  const announce = (a: boolean) => window.dispatchEvent(new CustomEvent("sw:hero-state", { detail: { active: a } }));
  const inView = () => { const r = box.current?.getBoundingClientRect(); return !!r && r.bottom > window.innerHeight * 0.15 && r.top < window.innerHeight * 0.85; };

  const play = useCallback(async (source: string) => {
    if (source === "hover" && !inView()) return;
    const el = ref.current;
    if (el && el.readyState >= 2) { el.currentTime = 0; void el.play().catch(() => { }); return; }
    if (busy.current) return;
    busy.current = true;
    setSize(pick());
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce); setOn(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    if (!reduce) {
      const mp4 = document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') !== "";
      const file = `${V}/hero-${pick()}.${mp4 ? "mp4" : "webm"}`;
      try { const b = await (await fetch(file)).blob(); url.current = URL.createObjectURL(b); setSrc(url.current); } catch { setSrc(file); }
    }
    busy.current = false;
  }, []);

  useEffect(() => {
    const f = (e: Event) => void play((e as CustomEvent<{ source: string }>).detail?.source || "click");
    window.addEventListener("sw:hero-play", f);
    try { if (sessionStorage.getItem("sw_play") === "1") { sessionStorage.removeItem("sw_play"); void play("click"); } } catch { }
    return () => { window.removeEventListener("sw:hero-play", f); if (url.current) URL.revokeObjectURL(url.current); };
  }, [play]);

  useEffect(() => { const v = ref.current; if (v) { v.muted = muted; v.volume = 0.8; } }, [muted, src]);

  useEffect(() => {
    if (!on) return;
    const io = new IntersectionObserver(([e]) => { const v = ref.current; if (v && !e.isIntersecting) v.pause(); }, { threshold: 0.1 });
    if (box.current) io.observe(box.current);
    const vis = () => { const v = ref.current; if (v && document.hidden) v.pause(); };
    const key = (e: KeyboardEvent) => { if (e.key === "PrintScreen") void navigator.clipboard?.writeText("© ShantanuWorks. Screenshots of this animation are not permitted.").catch(() => { }); };
    document.addEventListener("visibilitychange", vis); window.addEventListener("keyup", key);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); window.removeEventListener("keyup", key); };
  }, [on]);

  const onLoaded = (v: HTMLVideoElement) => {
    try { if (localStorage.getItem("sw_sound") === "on" && (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive) { v.muted = false; setMuted(false); } } catch { }
    void v.play().catch(() => { v.muted = true; setMuted(true); void v.play().catch(() => { }); });
  };
  const toggle = () => { const nm = !muted; setMuted(nm); setHint(false); try { localStorage.setItem("sw_sound", nm ? "off" : "on"); } catch { } };

  return (
    <div
      ref={box}
      className="sw-protect relative aspect-[960/436] w-full overflow-hidden rounded-3xl border border-white/15 shadow-glow"
      style={{ background: "#000515" }}
    >
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <div className="sw-bird sw-bird-1">🕊</div>
        <div className="sw-bird sw-bird-2">🕊</div>
        <div className="sw-bird sw-bird-3">🕊</div>
        <div className="sw-bird sw-bird-4">🕊</div>
        <div className="sw-bird sw-bird-5">🕊</div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${V}/hero-960-last.webp`}
        
        alt="ShantanuWorks. Dream, Design, Deliver."
        width={960}
        height={436}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute bottom-3 left-3">
  <img
    src="/brand/guruji.png"
    alt="AI Guruji"
    draggable={false}
    className="h-14 w-14 rounded-full border-2 border-cyan-400 object-cover shadow-[0_0_14px_rgba(34,211,238,.7)] sm:h-16 sm:w-16"
  />
</div>

      {on && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: shown ? 1 : 0, background: "#000515" }}
        >
          {still ? (
            <img
              src={`${V}/hero-${size}-last.webp`}
              alt=""
              draggable={false}
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={ref}
              src={src || undefined}
              poster={`${V}/hero-${size}-first.webp`}
              className="h-full w-full object-cover"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              controlsList="nodownload noremoteplayback"
              draggable={false}
              aria-label="ShantanuWorks logo animation"
              onContextMenu={(e) => e.preventDefault()}
              onLoadedData={(e) => onLoaded(e.currentTarget)}
              onPlay={() => announce(true)}
              onEnded={() => announce(false)}
            />
          )}

          <div
            className="absolute inset-0 z-10"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />

          {!still && (
            <button
              type="button"
              onClick={toggle}
              aria-pressed={!muted}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              className="absolute bottom-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-black/60 text-white backdrop-blur-md transition hover:bg-black/80 hover:border-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                {muted ? (
                  <path d="m16 9 5 6m0-6-5 6" />
                ) : (
                  <>
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                  </>
                )}
              </svg>

              {hint && (
                <span
                  className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-white/60"
                  aria-hidden="true"
                />
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}