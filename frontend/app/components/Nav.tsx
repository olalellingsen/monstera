"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import CustomCursor from "./CustomCursor";

const links = [
  { href: "/", label: "HOME" },
  { href: "/music", label: "MUSIC" },
  { href: "/concerts", label: "CONCERTS" },
];

export default function Nav() {
  const pathname = usePathname();
  const visibleLinks = links.filter((l) => l.href !== pathname);

  return (
    <nav className="absolute top-8 right-2 sm:px-8 text-right">
      <CustomCursor />
      <ul className="*:hover:italic">
        {visibleLinks.map((l) => (
          <Link key={l.href} href={l.href}>
            <h3>{l.label}</h3>
          </Link>
        ))}
      </ul>
    </nav>
  );
}
