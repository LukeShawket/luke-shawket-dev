import type { Metadata } from "next";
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
    <div className="mx-auto max-w-4xl px-2 pt-10 pb-20 sm:px-6 sm:pt-16 xl:pt-24">
      <h1 className="text-3xl font-semibold tracking-tight">Products</h1>
      <p className="mt-4 text-lg">Finished things I made that you can use today.</p>

      <section className="mt-12 space-y-16">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </section>
    </div>
  );
}
