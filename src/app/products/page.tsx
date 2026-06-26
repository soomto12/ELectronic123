import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { CartIndicator } from "@/components/cart-indicator";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-1 flex-col bg-background">
      <header className="sticky top-0 z-50 border-b border-gold/15 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-[0.15em] text-gold"
          >
            VOLTAIRE
          </Link>
          <CartIndicator />
        </div>
      </header>

      <main className="mx-auto max-w-7xl flex-1 px-6 py-16 sm:px-10">
        <h1 className="mb-2 text-sm font-medium uppercase tracking-widest text-gold">
          All Products
        </h1>
        <p className="mb-10 text-3xl font-semibold text-foreground">
          The full Voltaire collection
        </p>

        {products.length === 0 ? (
          <p className="text-foreground/50">
            No products yet — check back soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col rounded-2xl border border-gold/10 bg-foreground/[0.02] p-6 transition-all hover:border-gold/40"
              >
                <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-gold/15 via-transparent to-transparent">
                  {product.images[0] && (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  )}
                </div>
                <span className="mb-2 w-fit rounded-full bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
                  {product.category.name}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 text-lg font-semibold text-gold">
                  ${product.price.toString()}
                </p>
                <AddToCartButton
                  product={{
                    id: product.id,
                    name: product.name,
                    price: product.price.toString(),
                    image: product.images[0],
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
