// components/footer.tsx
import Link from "next/link";

export function Footer() {
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/LukeShawket",
      icon: (
        <svg className="h-5 w-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/lukeshawket",
      icon: (
        <svg className="h-5 w-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@lukeshawket",
      icon: (
        <svg className="h-5 w-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M5 4.5h14a3.5 3.5 0 0 1 3.5 3.5v8a3.5 3.5 0 0 1-3.5 3.5H5A3.5 3.5 0 0 1 1.5 16V8A3.5 3.5 0 0 1 5 4.5zM10 8.5v7l6-3.5-6-3.5z" />
        </svg>
      ),
    },
    {
      name: "itch.io",
      href: "https://pixelluke.itch.io/",
      icon: (
        <svg className="h-5 w-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h14a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5v-13zM6.5 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10.5 14.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="mx-auto max-w-5xl px-6 py-16 sm:px-20 xl:px-6 border-t border-[var(--foreground)]/10">
      <div className="flex flex-col items-center justify-center gap-8 text-center">
        {/* The main pages as text, for people and for search engines */}
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {[
            { name: "Home", href: "/" },
            { name: "Blogs", href: "/blogs" },
            { name: "About", href: "/about" },
            { name: "Things I made", href: "/products" },
          ].map((page) => (
            <Link key={page.href} href={page.href} className="underline-offset-4 hover:underline">
              {page.name}
            </Link>
          ))}
        </nav>

        {/* Larger Dynamic Theme Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              className="group relative inline-flex items-center gap-2.5 rounded-full border border-transparent px-4 py-2.5 text-[var(--foreground)]/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--foreground)]/15 hover:bg-[var(--foreground)]/10 hover:text-[var(--foreground)] hover:shadow-md"
            >
              {social.icon}
              <span className="font-mono text-sm font-semibold tracking-tight">
                {social.name}
              </span>
            </a>
          ))}
        </div>

        {/* Larger Copyright & Brand text without TM */}
        <p className="font-mono text-sm font-medium text-[var(--foreground)]/70">
          © {new Date().getFullYear()} Luke Shawket • All rights reserved
        </p>
      </div>
    </footer>
  );
}