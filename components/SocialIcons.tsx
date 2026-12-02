import { SOCIALS } from "@/lib/site";

function Glyph({ name }: { name: string }) {
  const s = { fill: "none", stroke: "#fff", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const t = { fill: "#fff", fontSize: 12, fontWeight: 800, textAnchor: "middle", fontFamily: "system-ui,sans-serif" } as const;
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      {name === "Instagram" && (<><rect x="4" y="4" width="16" height="16" rx="5" {...s} /><circle cx="12" cy="12" r="3.6" {...s} /><circle cx="17" cy="7" r=".9" fill="#fff" /></>)}
      {name === "YouTube" && (<><rect x="3" y="6" width="18" height="12" rx="4" {...s} /><path d="m10 9.5 5 2.5-5 2.5Z" fill="#fff" /></>)}
      {name === "X" && <path d="M5 5l14 14M19 5 5 19" {...s} />}
      {name === "LinkedIn" && <text x="12" y="16.5" {...t}>in</text>}
      {name === "Facebook" && <text x="12" y="18" {...t} fontSize={16}>f</text>}
      {name === "GitHub" && <text x="12" y="16" {...t} fontSize={10}>GH</text>}
    </svg>
  );
}

export default function SocialIcons() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Social media">
      {SOCIALS.map((s) => (
        <li key={s.name}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl transition hover:-translate-y-1 hover:rotate-[-4deg]" style={{ background: s.bg }}>
            <Glyph name={s.name} />
          </a>
        </li>
      ))}
    </ul>
  );
}
