import type { Metadata } from "next";
import { Nav } from "@/app/ui/nav";
import { ProductCard } from "@/app/ui/product-card";
import { getProducts } from "@/app/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Software and games by Luke Shawket that you can download or play, including Retlik.",
  alternates: { canonical: "/products" },
};

export const revalidate = 3600;

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="relative min-h-screen selection:bg-[var(--foreground)] selection:text-[var(--background)]">
      <Nav />

      <main className="mx-auto max-w-4xl px-6 pt-16 pb-24">
        <section className="space-y-4 border-b border-[var(--foreground)]/15 pb-10">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Products</h1>
          <p className="max-w-2xl text-lg text-[var(--foreground)]/80">
            Finished things I made that you can use today.
          </p>
        </section>

        <section className="mt-12 space-y-10">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </section>
      </main>
    </div>
  );
}
