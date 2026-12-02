"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { springStatus } from "@/data/spring-status";
export function SeasonNotice({ atMap = false }: { atMap?: boolean }) {
  const pathname = usePathname();
  if (!atMap && pathname === "/") return null;
  return (
    <aside className={`season-banner${atMap ? " map-season-notice" : ""}`} aria-label="Spring training status">
      <Link href={springStatus.path} className={atMap ? undefined : "guide-wrap"}>
        <span>{springStatus.banner}</span>
        <span className="season-banner-link">Read the latest update <span aria-hidden="true">→</span></span>
      </Link>
    </aside>
  );
}
