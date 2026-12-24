import Link from "next/link";

export const LINK =
  "underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

/** A link that opens other websites and files in a new tab. */
export function TextLink({ href, className = LINK, children }: { href: string; className?: string; children: React.ReactNode }) {
  return href.startsWith("/") && !href.endsWith(".pdf") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  );
}
