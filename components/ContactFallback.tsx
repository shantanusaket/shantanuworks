"use client";
import { SITE, waLink } from "@/lib/site";

/** Shown when the form cannot be saved (service down, network, blocked). The visitor can still reach us with what they typed. */
export default function ContactFallback({ d }: { d: Record<string, string> }) {
  const body = [
    "Name: " + (d.name || ""),
    d.organization ? "Organization: " + d.organization : "",
    d.phone ? "Phone: " + d.phone : "",
    d.project_type ? "Project type: " + d.project_type : "",
    d.goals ? "Goals: " + d.goals : "",
    "",
    d.message || "",
  ].filter((x, i) => x || i === 5).join("\n");
  const mail = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Project inquiry" + (d.project_type ? " – " + d.project_type : "")) + "&body=" + encodeURIComponent(body);
  const wa = waLink(("Hello ShantanuWorks, I'm " + (d.name || "interested in your services") + ". " + (d.message || "")).slice(0, 900));
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm" role="group" aria-label="Contact us directly instead">
      <p className="font-semibold text-navy">Your message is not lost — send it directly:</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">Send on WhatsApp</a>
        <a href={mail} className="btn-outline">Send by email</a>
      </div>
    </div>
  );
}
