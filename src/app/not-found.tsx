import Link from "next/link";
import { Vignette } from "@/components/illustrations/Vignette";

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_18rem]">
      <div>
        <p className="eyebrow text-terracotta">Error 404</p>
        <h1 className="display mt-3 text-5xl font-semibold sm:text-6xl">
          Foul ball. <span className="italic text-brick">That page is out of play.</span>
        </h1>
        <p className="lede mt-5">The page you were looking for doesn&rsquo;t exist, or it moved. These are good places to start:</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li><Link href="/" className="btn btn-primary">Home</Link></li>
          <li><Link href="/spring-training/2027" className="btn btn-secondary">2027 schedule</Link></li>
          <li><Link href="/neighborhood" className="btn btn-secondary">Neighborhood map</Link></li>
        </ul>
      </div>
      <Vignette variant="desert" className="hidden w-full md:block" />
    </section>
  );
}
