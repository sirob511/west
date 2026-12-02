"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuAboutLinks, menuGroups, menuShortcuts, nav, type NavLink } from "@/data/site";

export function HeaderLinks({ menu = false }: { menu?: boolean }) {
  const pathname = usePathname();

  const renderLinks = (links: NavLink[], className?: string) => (
    <ul className={className}>
      {links.map(({ href, label }) => (
        <li key={href}>
          {menu ? (
            // Keep dropdown navigation independent of hydration and client routing.
            <a href={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>
          ) : (
            <Link href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          )}
        </li>
      ))}
    </ul>
  );

  if (!menu) return renderLinks(nav);

  return (
    <>
      {renderLinks(menuShortcuts, "menu-shortcuts")}
      <div className="menu-groups">
        {menuGroups.map(({ title, links }) => (
          <section key={title}>
            <h2>{title}</h2>
            {renderLinks(links)}
          </section>
        ))}
      </div>
      {renderLinks(menuAboutLinks, "menu-about")}
    </>
  );
}
