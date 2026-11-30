import Link from "next/link";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b-2 border-ink bg-[#f7ddb5]">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 md:pt-12 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-12 lg:pb-2">
        <div>
          <Link
            href="/spring-training/2027"
            className="label group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-3 py-1 text-ink shadow-[var(--shadow-print-sm)] hover:bg-cream"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-brick" aria-hidden />
            2027 schedule is out · First pitch Feb. 19
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
          <h1 id="hero-heading" className="display mt-4 text-[3.1rem] font-semibold text-ink sm:text-7xl xl:text-[5.6rem]">
            Wrigleyville <span className="italic text-brick">West</span>
          </h1>
          <p className="display mt-1 text-[1.4rem] italic text-terracotta sm:text-3xl">Chicago baseball. Arizona sunshine.</p>
        </div>
        <div className="mt-4 lg:mt-0 lg:pb-3">
          <p className="max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
            An independent, illustrated guide to the Cubs&rsquo; spring training home in Mesa, Arizona: the ballpark, the practice fields, and the neighborhood around them.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="#explore" className="btn btn-primary">
              Explore Wrigleyville West
            </Link>
            <Link href="/plan-your-visit" className="btn btn-secondary">
              Plan your visit
            </Link>
          </div>
        </div>
      </div>
      <div className="relative h-[230px] sm:h-[340px] md:h-[440px] xl:h-[min(540px,58vh)]">
        {/* Static export of <HeroPanorama/> (scripts/build-art.mjs): cached, and adds nothing to hydration. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- vector artwork; next/image adds nothing for SVG */}
        <img
          src="/illustrations/hero-panorama.svg"
          alt="Illustrated panorama of a spring training ballpark in the Arizona desert: fans on the outfield lawn, a green scoreboard with a clock, palm trees and saguaros, and layered mountains under a low sun."
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <p className="label absolute bottom-2 right-3 rounded bg-paper/85 px-2 py-0.5 text-[0.65rem] text-ink-soft">
          Artistic illustration · not to scale
        </p>
      </div>
    </section>
  );
}
