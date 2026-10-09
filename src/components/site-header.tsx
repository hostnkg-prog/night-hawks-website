"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/teams", label: "Official Jersey" },
  { href: "/collaborators", label: "Collaborators" },
  { href: "/news", label: "Our Services" },
  { href: "/results", label: "Past Tournaments" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Media Updates" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link href="/" className="brand-lockup" onClick={() => setMenuOpen(false)}>
          <Image src="/NightHawks.jpg" width={1220} height={1220} sizes="(max-width: 720px) 44px, 52px" alt="" className="brand-crest" />
          <span className="brand-name">Night Hawks</span>
        </Link>

        <nav id="primary-navigation" aria-label="Main navigation" className={`site-nav${menuOpen ? " is-open" : ""}`}>
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
