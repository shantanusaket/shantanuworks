export const SITE = {
  name: "ShantanuWorks",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.shantanuworks.com").replace(/\/$/, ""),
  slogan: "Ideas. Engineered for Impact.",
  descriptor: "Engineering Digital Intelligence",
  pillars: "Technology • Data • AI",
  phone: process.env.NEXT_PUBLIC_PHONE || "+918210328847",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "918210328847",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sdgviewads@gmail.com",
  sdgview: process.env.NEXT_PUBLIC_SDGVIEW_URL || "https://www.sdgview.com",
  description:
    "ShantanuWorks designs, builds and scales intelligent digital systems — data dashboards, AI assistants, automation and modern web platforms — that turn ideas into measurable impact.",
};
export const waLink = (text = "Hello ShantanuWorks, I would like to discuss a project.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const SOCIALS = [
  { name: "LinkedIn", url: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/", bg: "#0a66c2" },
  { name: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/", bg: "#d62976" },
  { name: "X", url: process.env.NEXT_PUBLIC_X_URL || "https://x.com/", bg: "#1f2937" },
  { name: "YouTube", url: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/", bg: "#dc2626" },
  { name: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/", bg: "#1877f2" },
  { name: "GitHub", url: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/", bg: "#6e40c9" },
];
