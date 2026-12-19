'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

export interface HeaderProps {
  brandName: string;
  navItems: Array<{ title: string; href: string }>;
  resume: {
    path: string;
    label: string;
  };
}

const buttonOutline =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium whitespace-nowrap text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface';

export default function Header({ brandName, navItems, resume }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="shrink-0 text-[0.9375rem] font-semibold tracking-tight text-foreground"
        >
          {brandName}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 min-[900px]:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-16 items-center px-3 text-sm whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-px after:transition-colors ${
                  active
                    ? 'font-medium text-foreground after:bg-primary'
                    : 'text-ink-secondary after:bg-transparent hover:text-foreground'
                }`}
              >
                {item.title}
              </Link>
            );
          })}
          <a
            href={resume.path}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonOutline} ml-3 h-9 px-3.5`}
          >
            <FileText aria-hidden className="size-4 text-muted-foreground" />
            {resume.label}
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="-mr-2 inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-surface min-[900px]:hidden"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? (
            <X aria-hidden className="size-5" />
          ) : (
            <Menu aria-hidden className="size-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        inert={!mobileMenuOpen}
        className={`grid overflow-hidden border-border bg-background transition-[grid-template-rows] duration-200 ease-out min-[900px]:hidden ${
          mobileMenuOpen ? 'grid-rows-[1fr] border-t' : 'grid-rows-[0fr]'
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0">
          <div className="flex flex-col px-5 py-3 sm:px-8">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex h-11 items-center border-l-2 pl-3 text-[0.9375rem] transition-colors ${
                    active
                      ? 'border-primary font-medium text-foreground'
                      : 'border-transparent text-ink-secondary hover:text-foreground'
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
            <a
              href={resume.path}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className={`${buttonOutline} mt-3 mb-2 w-full`}
            >
              <FileText aria-hidden className="size-4 text-muted-foreground" />
              {resume.label}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
