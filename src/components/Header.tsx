"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, sectionIds, site } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';

// On the home page the section on screen decides; project pages belong to Projects.
function isActive(pathname: string, section: string, href: string) {
  if (pathname === '/') return href === (section ? `/#${section}` : '/');
  return href === '/#projects' && pathname.startsWith('/projects');
}

export default function Header() {
  const pathname = usePathname();
  const section = useActiveSection(sectionIds, pathname === '/');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header
      className={`site-header sticky top-0 z-40 border-b border-transparent ${scrolled || menuOpen ? 'is-scrolled' : ''}`}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between md:h-20">
        <Link href="/" className="text-xl font-bold tracking-[-0.02em] text-ink md:text-[1.375rem]">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => {
              const active = isActive(pathname, section, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'true' : undefined}
                    className={`link text-base transition-colors duration-fast ${
                      active ? 'text-accent' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a href={site.cv} download={site.cvFileName} className="btn btn-secondary btn-sm">
            Download CV
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-fast ${
                menuOpen ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-6 bg-current transition-transform duration-fast ${
                menuOpen ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu absolute left-0 right-0 top-full border-b border-line bg-bg md:hidden ${
          menuOpen ? 'is-open' : ''
        }`}
      >
        <nav aria-label="Main mobile" className="container-page py-4">
          <ul>
            {navLinks.map((link) => {
              const active = isActive(pathname, section, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'true' : undefined}
                    className={`block py-3 text-lg ${active ? 'text-accent' : 'text-ink'}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a href={site.cv} download={site.cvFileName} className="btn btn-secondary mt-3 w-full">
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
