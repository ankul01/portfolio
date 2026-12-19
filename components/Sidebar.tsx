'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { sidebarConfig } from '@/config/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const currentPath = Object.keys(sidebarConfig).find(
    (path) => pathname === path || pathname.startsWith(path + '/')
  );

  const sidebarItems = useMemo(
    () => (currentPath ? sidebarConfig[currentPath] : []),
    [currentPath]
  );
  const [active, setActive] = useState(
    sidebarItems[0]?.href.replace(/^#/, '') ?? ''
  );

  useEffect(() => {
    if (sidebarItems.length === 0) return;

    const sections = sidebarItems
      .map((item) => document.getElementById(item.href.replace(/^#/, '')))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const update = () => {
      const offset = 120;
      let current = sections[0]?.id ?? '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top - offset <= 0) {
          current = section.id;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const last = sections.at(-1);
      if (atBottom && last) {
        current = last.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sidebarItems]);

  if (sidebarItems.length === 0) {
    return null;
  }

  return (
    <>
      <nav
        aria-label="On this page (jump links)"
        className="-mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:hidden"
      >
        <ul className="flex w-max gap-2">
          {sidebarItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex h-9 items-center rounded-full border border-border bg-card px-3.5 text-[0.8125rem] whitespace-nowrap text-ink-secondary transition-colors hover:border-border-strong hover:text-foreground"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <aside className="hidden self-start lg:sticky lg:top-24 lg:block">
        <nav aria-label="On this page">
          <p className="eyebrow mb-4">On this page</p>
          <ul className="border-l border-border">
            {sidebarItems.map((item) => {
              const id = item.href.replace(/^#/, '');
              const isCurrent = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={`-ml-px block border-l py-1.5 pl-4 text-sm leading-snug transition-colors ${
                      isCurrent
                        ? 'border-primary font-medium text-foreground'
                        : 'border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground'
                    }`}
                  >
                    {item.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
