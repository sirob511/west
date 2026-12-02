"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileNav, nav } from "@/data/site";
export function HeaderLinks({ mobile = false }: { mobile?: boolean }) {
  const links = mobile ? mobileNav : nav;
  const pathname = usePathname();
  return (
    <ul>
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            prefetch={mobile ? false : undefined}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
