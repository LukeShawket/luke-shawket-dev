import Image from "next/image";
import type { Product } from "@/app/lib/products";
import { LINK, TextLink } from "@/app/ui/text-link";

export function ProductCard({ product }: { product: Product }) {
  const { image } = product;
  return (
    <article>
      {image && (
        <div className="mb-6 overflow-hidden rounded-lg shadow-lg shadow-black/5 ring-1 ring-ink/10">
          {(["light", "dark"] as const).map((theme) => (
            <Image
              key={theme}
              src={image[theme]}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 850px) 800px, 100vw"
              className={`h-auto w-full ${theme === "light" ? "block dark:hidden" : "hidden dark:block"}`}
            />
          ))}
        </div>
      )}
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="mt-1 leading-relaxed text-ink/80">{product.description}</p>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        <TextLink href={product.primary.href} className={`font-medium ${LINK}`}>{product.primary.label}</TextLink>
        {product.links.map((link) => (
          <TextLink key={link.href} href={link.href}>{link.label}</TextLink>
        ))}
      </p>
      <p className="mt-3 text-sm text-ink/70">{product.facts}</p>
    </article>
  );
}
