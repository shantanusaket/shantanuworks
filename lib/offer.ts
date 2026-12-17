import type { Service } from "@/lib/defaults";

// The six services we sell. Edit the words here; the home page, the services page and the sitemap all read this one list.
// No prices, timelines or results are promised on purpose: scope and quote are agreed in writing with each client.
export const OFFER: Service[] = [
  {
    slug: "dashboard-development", icon: "chart", sort: 1, title: "Dashboard Development",
    summary: "One clear screen for the numbers that run your business, built from your own sales, operations or programme data.",
    description: "We turn spreadsheets, forms and databases into dashboards that owners and managers actually open every day, so decisions rest on current numbers instead of guesswork.",
    deliverables: ["Owner and management KPI dashboards", "Sales, stock and finance views", "Excel, Google Sheets and database connections", "Mobile-friendly, shareable web dashboards", "Simple handover so your team can update it"],
  },
  {
    slug: "data-analytics", icon: "doc", sort: 2, title: "Data Analytics",
    summary: "Clean, organised data and plain-language findings that show what is working and what is not.",
    description: "We clean messy data, check it for errors and analyse it to answer specific business questions, then explain the answer without jargon.",
    deliverables: ["Data cleaning and validation", "Trend, comparison and segment analysis", "MIS and performance reports", "Survey and programme data analysis", "Written summary of findings and next steps"],
  },
  {
    slug: "ai-solutions", icon: "brain", sort: 3, title: "AI Solutions",
    summary: "Practical AI assistants and tools that answer questions, sort enquiries and save repetitive work.",
    description: "We add AI only where it helps: a chat assistant that answers from your own information, document search, or a tool that drafts and sorts routine work for your team to review.",
    deliverables: ["Website and WhatsApp-style chat assistants", "Answers from your own documents and FAQs", "Enquiry sorting and lead qualification", "Drafting helpers for routine messages and reports", "A clear note on what the AI can and cannot do"],
  },
  {
    slug: "automation-systems", icon: "gear", sort: 4, title: "Automation Systems",
    summary: "Repeated manual steps turned into reliable, automatic workflows.",
    description: "If your team copies data between sheets, chases follow-ups by hand or sends the same messages every week, we can automate it so it happens on time without being asked.",
    deliverables: ["Form to sheet, email and alert workflows", "Automatic reminders and follow-ups", "Report generation on a schedule", "Lead and enquiry tracking", "Documentation so you can change it later"],
  },
  {
    slug: "websites", icon: "globe", sort: 5, title: "Websites",
    summary: "Fast, clear business websites that explain what you do and make it easy to contact you.",
    description: "We build modern, mobile-friendly websites with clear messaging, search-friendly pages and a contact flow that reaches you by form, email or WhatsApp.",
    deliverables: ["Business and service websites", "Mobile-first design", "Search-friendly page structure", "Contact form, email and WhatsApp links", "Content you can update yourself"],
  },
  {
    slug: "mvp-development", icon: "star", sort: 6, title: "MVP Development",
    summary: "A working first version of your product, so you can test it with real users before spending more.",
    description: "We help you decide the smallest useful version of your idea, build it, and put it in front of real users, keeping running costs low while you learn.",
    deliverables: ["Scope workshop to decide what to build first", "Web app with login and a database", "Admin screen to manage your data", "Low-cost hosting setup", "A short list of what to build next"],
  },
];