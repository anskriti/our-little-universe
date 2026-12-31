import React, { useEffect, useState } from 'react';
import { ShiuliFlower } from './BengaliMotifs';

const NAV_ITEMS = [
  { id: 'letter', label: 'Letter' },
  { id: 'memories', label: 'Memories' },
  { id: 'dreams', label: 'Dreams' },
  { id: 'promises', label: 'Promises' },
  { id: 'proposal', label: 'Forever' },
];

export const SectionNav: React.FC<{ visible: boolean }> = ({ visible }) => {
  const [active, setActive] = useState('letter');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target.id) {
          setActive(visibleEntry.target.id);
        }
      },
      { threshold: [0.25, 0.55] }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <header className="fixed left-0 right-0 top-3 z-30 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Story chapters"
        className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-rose/45 bg-ivory/85 px-2.5 py-1.5 shadow-[0_8px_24px_-12px_rgba(113,61,75,0.28)] backdrop-blur-md sm:gap-2 sm:px-4"
      >
        <span className="mr-1 hidden items-center gap-1.5 border-r border-rose/35 pr-3 font-serif text-sm font-semibold text-burgundy sm:inline-flex">
          <ShiuliFlower className="h-4 w-4" />
          S &amp; A
        </span>
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition sm:px-3 sm:text-xs ${
                isActive
                  ? 'bg-burgundy text-ivory shadow-sm'
                  : 'text-ink/75 hover:bg-butter/50 hover:text-burgundy'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
};
