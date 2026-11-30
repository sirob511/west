import { Callout } from "@/components/ui/Sources";
import { formatChecked } from "@/data/site";
import { scheduleRetrieved } from "@/data/schedule";

export function LaborNotice({ className = "" }: { className?: string }) {
  return (
    <Callout
      tone="alert"
      title="Before you book: possible work stoppage"
      className={className}
    >
      MLB&rsquo;s labor agreement with the players&rsquo; union expires Dec. 1,
      2026. If there&rsquo;s a lockout, spring training could be delayed or
      games could be canceled. The dates below are the official schedule as
      published. If you&rsquo;re booking travel, check the{" "}
      <a
        rel="noopener noreferrer"
        target="_blank"
        className="link"
        href="https://www.mlb.com/cubs/schedule/spring-training"
      >
        Cubs&rsquo; official schedule
      </a>{" "}
      and choose refundable options where you can.
    </Callout>
  );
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
