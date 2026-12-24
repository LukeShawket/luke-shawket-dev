'use client';

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/app/ui/theme-toggle';

function FilledHome({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.47 2.47a.75.75 0 0 1 1.06 0l9 9a.75.75 0 0 1-1.06 1.06l-.97-.97V21a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H4.5A.75.75 0 0 1 3.75 21V11.56l-.97.97a.75.75 0 0 1-1.06-1.06l9-9Z" />
    </svg>
  );
}

function FilledBlog({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.25 3v17.25c0 .414-.336.75-.75.75H4.5A2.25 2.25 0 0 1 2.25 18.75V5.25A2.25 2.25 0 0 1 4.5 3h6.75Z" />
      <path d="M12.75 3v17.25c0 .414.336.75.75.75h6c1.243 0 2.25-1.007 2.25-2.25V5.25A2.25 2.25 0 0 0 19.5 3h-6.75Z" />
    </svg>
  );
}

function FilledUser({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.6-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
    </svg>
  );
}

function FilledBox({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.4 6.3 12 11.2l8.6-4.9a1.5 1.5 0 0 0-.4-.3l-7.5-4.1a1.5 1.5 0 0 0-1.4 0L3.8 6a1.5 1.5 0 0 0-.4.3Z" />
      <path d="M2.75 7.7v8.6c0 .54.3 1.04.77 1.3l7.73 4.3v-9.4l-8.5-4.8ZM12.75 21.9l7.73-4.3c.47-.26.77-.76.77-1.3V7.7l-8.5 4.8v9.4Z" />
    </svg>
  );
}

const LINKS = [
  { name: 'Home', href: '/', icon: FilledHome },
  { name: 'Things I made', href: '/products', icon: FilledBox },
  { name: 'Blogs', href: '/blogs', icon: FilledBlog },
  { name: 'About', href: '/about', icon: FilledUser },
];

/** At the top of the page on phones, where it scrolls away so that no text runs behind it.
    From sm on it stays at the left side. */
export function Nav() {
  const pathname = usePathname();
  // The link that was just clicked, so that the highlight moves before the next page has loaded
  const [clicked, setClicked] = useState({ from: '', index: -1 });
  const current = LINKS.findIndex(({ href }) => (href === '/' ? pathname === '/' : pathname.startsWith(href)));
  const active = clicked.from === pathname ? clicked.index : current;

  // Where the highlight is, and which way it went to get there
  const [blob, setBlob] = useState({ index: active, move: '' });
  if (active !== -1 && active !== blob.index) {
    setBlob({ index: active, move: blob.index === -1 ? '' : active > blob.index ? 'forward' : 'back' });
  }

  return (
    <aside className="absolute top-4 left-1/2 z-50 -translate-x-1/2 sm:fixed sm:top-1/2 sm:left-4 sm:translate-x-0 sm:-translate-y-1/2 xl:left-24">
      <div className="flex items-center gap-1 p-1 sm:flex-col">
        <nav aria-label="Main" className="relative flex gap-1 sm:flex-col">
          <span
            aria-hidden="true"
            data-move={blob.move}
            className="nav-blob rounded-xl bg-ink/10"
            style={{ '--index': Math.max(blob.index, 0), '--count': LINKS.length, opacity: active === -1 ? 0 : 1 } as CSSProperties}
          />
          {LINKS.map(({ name, href, icon: Icon }, index) => {
            const isActive = index === active;
            return (
              <Link
                key={href}
                href={href}
                onNavigate={() => setClicked({ from: pathname, index })}
                aria-label={name}
                aria-current={index === current ? 'page' : undefined}
                className={`group relative flex size-11 items-center justify-center rounded-xl transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ink ${
                  isActive ? 'text-ink' : 'text-ink/55 hover:text-ink'
                }`}
              >
                <span className="transition-transform duration-300 ease-[cubic-bezier(0.3,1.8,0.5,1)] group-hover:scale-112 group-active:scale-80 motion-reduce:transition-none">
                  <Icon className={`size-5 ${isActive && blob.move ? 'nav-hop' : ''}`} />
                </span>
                {/* The name slides out beside the icon */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full ml-2 hidden origin-left -translate-x-2 scale-90 whitespace-nowrap rounded-lg bg-paper/90 px-2 py-0.5 text-sm text-ink/70 opacity-0 transition duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none sm:block"
                >
                  {name}
                </span>
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </aside>
  );
}
