"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";
export function HeaderLinks() {
  const pathname = usePathname();
  return (
    <ul>
      {nav.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
