import Image from "next/image";
import Link from "next/link";
import type { Product, ProductLink } from "@/app/lib/products";

function TextLink({ link }: { link: ProductLink }) {
  const className =
    "underline decoration-[var(--foreground)]/40 underline-offset-4 transition-colors hover:decoration-[var(--foreground)]";
  return link.href.startsWith("/") ? (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
    </a>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { image } = product;
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--foreground)]/20">
      {image && (
        <div className="border-b border-[var(--foreground)]/20">
          <Image
            src={image.light}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="block h-auto w-full dark:hidden"
          />
          <Image
            src={image.dark}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="hidden h-auto w-full dark:block"
          />
        </div>
      )}
      <div className="p-6 sm:p-8">
        <h3 className="text-2xl font-bold tracking-tight">{product.name}</h3>
        <p className="mt-1 text-lg">{product.tagline}</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--foreground)]/80">
          {product.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={product.primary.href}
            className="inline-flex rounded-full bg-[var(--foreground)] px-6 py-3 font-semibold text-[var(--background)] transition-opacity hover:opacity-85"
          >
            {product.primary.label}
          </a>
          {product.links.map((link) => (
            <TextLink key={link.href} link={link} />
          ))}
        </div>
        <p className="mt-5 text-sm text-[var(--foreground)]/75">{product.facts}</p>
      </div>
    </article>
  );
}
