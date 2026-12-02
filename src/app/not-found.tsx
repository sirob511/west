import Link from "next/link";

export default function NotFound() {
  return (
    <section className="guide-wrap field-guide guide-opening">
      <div>
        <h1>Page not found</h1>
        <p>This page has moved or no longer exists.</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li><Link href="/" className="btn btn-primary">Home</Link></li>
          <li><Link href="/spring-training/2027" className="btn btn-secondary">2027 schedule</Link></li>
          <li><Link href="/neighborhood" className="btn btn-secondary">Around Sloan Park</Link></li>
        </ul>
      </div>
    </section>
  );
}
