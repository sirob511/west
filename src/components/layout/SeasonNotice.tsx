import Link from "next/link";
import { springStatus } from "@/data/spring-status";
export function SeasonNotice() {
  return (
    <aside className="season-banner" aria-label="Spring training status">
      <Link href={springStatus.path} className="guide-wrap">
        <span>{springStatus.banner}</span>
        <span className="season-banner-link">Latest update <time className="season-banner-date" dateTime={springStatus.checked}>· {springStatus.checkedShort}</time></span>
      </Link>
    </aside>
  );
}
