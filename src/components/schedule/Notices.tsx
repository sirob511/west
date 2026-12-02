import Link from "next/link";
import { springStatus } from "@/data/spring-status";
import { formatChecked } from "@/data/site";
import { scheduleRetrieved } from "@/data/schedule";

export function LaborNotice({ className = "" }: { className?: string }) {
  return <aside className={`schedule-status ${className}`} aria-label="Schedule status"><strong>Dates may change during MLB’s lockout.</strong> <Link href={springStatus.path}>Updates</Link> · <span>{springStatus.checkedLabel}</span></aside>;
}

export function TimesNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-ink-soft ${className}`}>
      All times are Arizona time (MST): one hour behind Chicago before
      March 14, 2027, and two hours behind afterward. Start times are from
      MLB’s data and remain provisional until confirmed by the Cubs.
      “TBA” means no time is listed.
      Schedule data retrieved {formatChecked(scheduleRetrieved)}.
    </p>
  );
}
