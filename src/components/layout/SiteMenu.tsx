"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/** <details>-based menu (works without JS) that also closes on navigation, Escape and outside clicks. */
export function SiteMenu({ summary, children }: { summary: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    // Preserve native opening before hydration; only a route change should close it.
    if (previousPathname.current !== pathname && ref.current) ref.current.open = false;
    previousPathname.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted && ref.current) ref.current.open = false;
    };
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <details
      ref={ref}
      className="site-menu"
      onBlur={(event) => {
        // A touch can blur the toggle before the tapped link receives its click.
        // Only dismiss here for an actual focus move outside the menu.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onClick={(event) => {
        const link = (event.target as Element).closest("a");
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        // Let the browser follow links before dismissing the menu. Only an exact
        // current-page link is handled in place.
        if (link.href !== window.location.href) return;
        event.preventDefault();
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }}
    >
      {summary}
      {children}
    </details>
  );
}
