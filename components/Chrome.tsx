"use client";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
/** Public pages get the dark vibrant theme and chrome; /admin is left untouched. */
export default function Chrome({ top, bottom, children }: { top: ReactNode; bottom: ReactNode; children: ReactNode }) {
  const admin = usePathname()?.startsWith("/admin");
  if (admin) return <>{children}</>;
  return (<div className="theme-vivid min-h-screen">{top}{children}{bottom}</div>);
}
