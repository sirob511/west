import Link from "next/link";
import { springStatus } from "@/data/spring-status";
import { formatChecked } from "@/data/site";
import { scheduleRetrieved } from "@/data/schedule";

export function LaborNotice({ className = "" }: { className?: string }) {
  return <aside className={`schedule-status ${className}`} aria-label="Schedule status"><strong>Published schedule · subject to change.</strong> MLB’s lockout is underway. <Link href={springStatus.path}>Read the latest spring training update</Link>. <span>Checked {springStatus.checkedLabel}.</span></aside>;
}

export function TimesNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-ink-soft ${className}`}>
      <strong className="text-ink">About times:</strong> All times are Arizona
      time (MST). Arizona doesn&rsquo;t change its clocks. Until Chicago springs
      forward on March 14, 2027, Arizona is one hour behind Chicago, and after
      that it&rsquo;s two hours behind. The start times come from MLB&rsquo;s
      schedule data, but the Cubs haven&rsquo;t confirmed them yet, so treat
      them as provisional. &ldquo;TBA&rdquo; means no time has been listed.
      Schedule data retrieved {formatChecked(scheduleRetrieved)}.
    </p>
  );
}
