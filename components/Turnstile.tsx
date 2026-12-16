"use client";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void; reset: (id?: string) => void };
  }
}
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Free Cloudflare Turnstile widget. Injects a hidden "cf-turnstile-response" input into the surrounding form. */
export default function Turnstile({ siteKey }: { siteKey: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id: string | undefined;
    let dead = false;
    const mount = () => {
      if (dead || !ref.current || !window.turnstile) return;
      id = window.turnstile.render(ref.current, { sitekey: siteKey, theme: "light" });
    };
    let script: HTMLScriptElement | null = null;
    if (window.turnstile) mount();
    else {
      script = document.querySelector<HTMLScriptElement>('script[src="' + SRC + '"]');
      if (!script) { script = document.createElement("script"); script.src = SRC; script.async = true; document.head.appendChild(script); }
      script.addEventListener("load", mount);
    }
    return () => {
      dead = true;
      script?.removeEventListener("load", mount);
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, [siteKey]);
  return <div ref={ref} className="min-h-[65px]" />;
}
