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
      <li>
        <Link
          className="header-schedule"
          href="/spring-training/2027"
          aria-current={
            pathname === "/spring-training/2027" ? "page" : undefined
          }
        >
          2027 game dates
        </Link>
      </li>
    </ul>
  );
}
