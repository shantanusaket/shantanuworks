"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { T } from "@/lib/i18n";

const V = "/brand/video";
const FPS = 24;
const CH = [0, 2, 3, 3.7, 4.6]; // chapter start times in seconds: flock, spark, bird, SW forms, slogan

/**
 * Hero visual. Rests on the existing 3D logo image. When the header logo is clicked (event "sw:hero-play", or the flag set before
 * navigating from another page) the full intro fades in, plays once and holds its last frame. Viewers can pause, step frame by frame,
 * scrub, or jump between chapters. The clip is fetched only at that moment. There is no download button, no context menu and no
 * picture-in-picture, which stops casual saving. A determined person can still capture any video a browser plays.
 */
export default function HeroShowcase() {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(false);
  const [still, setStill] = useState(false);
  const [size, setSize] = useState(508);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);
  const [total, setTotal] = useState(129);

  const start = () => {
    setSize(window.innerWidth < 480 ? 384 : 508);
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setOn(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    const v = ref.current; if (v) { v.currentTime = 0; void v.play().catch(() => {}); }
  };

  useEffect(() => {
    const f = () => start();
    window.addEventListener("sw:hero-play", f);
    try { if (sessionStorage.getItem("sw_play") === "1") { sessionStorage.removeItem("sw_play"); start(); } } catch {}
    return () => window.removeEventListener("sw:hero-play", f);
  }, []);

  useEffect(() => {
    if (!on || still) return;
    let id = 0;
    const tick = () => { const v = ref.current; if (v) setFrame(Math.round(v.currentTime * FPS)); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on, still]);

  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused || v.ended) { if (v.ended) v.currentTime = 0; void v.play(); } else v.pause(); };
  const seek = (f: number) => { const v = ref.current; if (!v) return; v.pause(); v.currentTime = Math.min(Math.max(0, f), total) / FPS; setFrame(Math.round(v.currentTime * FPS)); };
  const chapter = (i: number) => { const v = ref.current; if (!v) return; v.currentTime = CH[i]; void v.play(); };
  const c = CH.reduce((a, t, i) => (frame / FPS >= t - 0.02 ? i : a), 0);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-glow" style={{ background: "#000515" }}>
      <Image src="/brand/logo-3d.png" alt="ShantanuWorks — Data, AI, Automation, Web Solutions" width={334} height={260} className="h-auto w-full" priority />
      {on && (
        <div className="absolute inset-0 transition-all duration-700 ease-out" style={{ opacity: shown ? 1 : 0, transform: shown ? "scale(1)" : "scale(0.94)", filter: shown ? "none" : "blur(6px)", background: "#000515" }}>
          {still ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${V}/hero-${size}-last.webp`} alt="ShantanuWorks. Dream, Design, Deliver." draggable={false} className="h-full w-full object-contain" />
          ) : (
            <>
              <video ref={ref} className="h-full w-full cursor-pointer object-contain" muted playsInline autoPlay preload="auto" poster={`${V}/hero-${size}-first.webp`}
                disablePictureInPicture controlsList="nodownload noremoteplayback" draggable={false} aria-label="ShantanuWorks intro animation"
                onContextMenu={(e) => e.preventDefault()} onClick={toggle}
                onLoadedMetadata={(e) => setTotal(Math.round(e.currentTarget.duration * FPS))}
                onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}>
                <source src={`${V}/hero-${size}.webm`} type="video/webm" />
                <source src={`${V}/hero-${size}.mp4`} type="video/mp4" />
              </video>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-8 text-white">
                <input type="range" min={0} max={total} step={1} value={frame} onChange={(e) => seek(Number(e.target.value))} aria-label="Animation position, frame by frame" className="h-1 w-full cursor-pointer accent-violet-500" />
                <div className="mt-1 flex items-center gap-2 text-xs">
                  <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25">{playing ? "❚❚" : "▶"}</button>
                  <button type="button" onClick={() => seek(frame - 1)} aria-label="Previous frame" className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/25">‹</button>
                  <button type="button" onClick={() => seek(frame + 1)} aria-label="Next frame" className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/25">›</button>
                  <span className="ml-1 truncate font-semibold"><T k={`ch.${c + 1}`} /></span>
                  <span className="ml-auto flex items-center gap-1.5">
                    {CH.map((_, i) => (<button key={i} type="button" onClick={() => chapter(i)} aria-label={`Chapter ${i + 1}`} className={`h-2.5 rounded-full transition-all ${i === c ? "w-6 bg-white" : "w-2.5 bg-white/40"}`} />))}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
