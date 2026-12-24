'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [used, setUsed] = useState(false); // the icon only turns after a click, not when the page loads

  const toggleTheme = () => {
    const change = () => {
      setUsed(true);
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    };
    if ('startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Turns the page like a book, see globals.css
      document.startViewTransition(() => flushSync(change));
    } else {
      change();
    }
  };

  const turn = used ? 'nav-turn' : '';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark"
      className="group flex size-11 cursor-pointer items-center justify-center rounded-xl text-ink/55 transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
    >
      <span className="transition-transform duration-300 ease-[cubic-bezier(0.3,1.8,0.5,1)] group-hover:scale-112 group-active:scale-80 motion-reduce:transition-none">
        <Sun className={`hidden size-[18px] dark:block ${turn}`} />
        <Moon className={`size-[18px] dark:hidden ${turn}`} />
      </span>
    </button>
  );
}
