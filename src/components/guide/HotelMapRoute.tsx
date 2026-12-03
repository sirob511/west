"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { hotelMapRoutes } from "@/data/hotel-map-paths";

/**
 * Draw in the SVG's native CSS-pixel coordinates. A normalized pathLength on
 * a stretched SVG with non-scaling strokes can repeat the reveal dash along
 * the route, exposing disconnected sections instead of one advancing end.
 */
export function HotelMapRoute({ locationId, replay }: { locationId: string | null; replay: number }) {
  const maskId = `hotel-route-${useId()}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const maskRef = useRef<SVGMaskElement>(null);
  const revealRef = useRef<SVGPathElement>(null);
  const paperRef = useRef<SVGPathElement>(null);
  const dashesRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const mask = maskRef.current;
    const reveal = revealRef.current;
    const paper = paperRef.current;
    const dashes = dashesRef.current;
    const points = locationId ? hotelMapRoutes[locationId] : undefined;
    if (!svg || !mask || !reveal || !paper || !dashes) return;
    if (!points) {
      svg.style.visibility = "hidden";
      for (const path of [reveal, paper, dashes]) path.removeAttribute("d");
      return;
    }
    const routePoints = points;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    let lastWidth = 0;
    let lastHeight = 0;

    function draw(width: number, height: number, animate: boolean) {
      animation?.cancel();
      animation = undefined;
      lastWidth = width;
      lastHeight = height;
      if (width <= 0 || height <= 0) {
        svg!.style.visibility = "hidden";
        return;
      }

      const path = routePoints.map(([x, y], index) => `${index ? "L" : "M"} ${x * width / 100} ${y * height / 100}`).join(" ");
      for (const element of [reveal!, paper!, dashes!]) element.setAttribute("d", path);
      mask!.setAttribute("width", String(width + 16));
      mask!.setAttribute("height", String(height + 16));

      // One dash longer than the entire real path prevents a second reveal
      // interval anywhere along it. The small surplus also covers rounding at
      // the final point. Dashes on the colored path stay completely static.
      const length = Math.ceil(reveal!.getTotalLength()) + 1;
      reveal!.style.strokeDasharray = `${length} ${length}`;
      reveal!.style.strokeDashoffset = "0";
      svg!.style.visibility = "visible";

      if (animate && !motion.matches) {
        animation = reveal!.animate([
          { strokeDashoffset: String(length) },
          { strokeDashoffset: "0" },
        ], { duration: 800, easing: "ease-out" });
      }
    }

    const size = svg.getBoundingClientRect();
    draw(size.width, size.height, replay > 0);

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // The observer delivers an initial entry, too. Do not restart or finish
      // the click animation for that unchanged measurement.
      if (Math.abs(width - lastWidth) < 0.5 && Math.abs(height - lastHeight) < 0.5) return;
      // A responsive resize gets the complete, correctly reprojected route;
      // resizing or revealing the desktop map never replays an old click.
      draw(width, height, false);
    });
    observer.observe(svg);

    function finishForReducedMotion() {
      if (motion.matches) animation?.cancel();
    }
    motion.addEventListener("change", finishForReducedMotion);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", finishForReducedMotion);
      animation?.cancel();
    };
  }, [locationId, replay]);

  return <svg ref={svgRef} className="hotel-map-route" aria-hidden="true"
    data-location={locationId} style={{ visibility: "hidden" }}>
    <defs>
      <mask ref={maskRef} id={maskId} maskUnits="userSpaceOnUse" x="-8" y="-8">
        <path ref={revealRef} className="hotel-route-reveal" fill="none" stroke="white"
          strokeWidth="12" strokeLinecap="butt" strokeLinejoin="round" />
      </mask>
    </defs>
    <g mask={`url(#${maskId})`}>
      <path ref={paperRef} className="hotel-route-paper" fill="none" />
      <path ref={dashesRef} className="hotel-route-dashes" fill="none" />
    </g>
  </svg>;
}
